/* ================================================================
   CRAFTGLOSS — APP.JS
================================================================ */

/* ----------------------------------------------------------------
   CONSTANTS
---------------------------------------------------------------- */
const OWNER_EMAIL = 'scutelnicv6@gmail.com';
const ADMIN_PASS  = 'craftgloss2025';

// EmailJS — completează cu datele tale de pe emailjs.com
const EMAILJS_PUBLIC_KEY   = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID   = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID  = 'YOUR_TEMPLATE_ID';

/* ----------------------------------------------------------------
   TRANSLATIONS
---------------------------------------------------------------- */
const T = {
  ro: {
    'nav.services':'Servicii','nav.gallery':'Galerie','nav.about':'Despre',
    'nav.contact':'Contact','nav.cta':'Rezervă acum','mob.cta':'Rezervă acum →',
    'hero.badge':'Disponibil Sâmbătă & Duminică',
    'hero.l1':'Mașina','hero.l2':'Ta Merită','hero.l3':'Perfecțiunea',
    'hero.desc':'Servicii profesionale de <strong>polisare și detailing auto</strong> la tine acasă. Eliminăm zgârieturile, restaurăm farurile și protejăm vopseaua cu rezultate de service premium.',
    'hero.btn1':'Rezervă o zi','hero.btn2':'Vezi serviciile',
    'hero.stat1':'Satisfacție garantată','hero.stat2':'Ani experiență','hero.stat3':'Mașini tratate',
    'hero.scroll':'Scroll',
    'sec.svc.label':'Ce oferim','sec.svc.title':'Serviciile Noastre',
    'sec.svc.sub':'Fiecare mașină primește atenția pe care o merită, indiferent de starea vopselei.',
    's1.name':'Polish O Etapă','s1.desc':'Ideal pentru mașini cu vopsea în stare bună. Elimină micro-zgârieturile de la spălat și redă luciul original.','s1.dur':'4-5 ore',
    's2.name':'Polish 2 Etape','s2.desc':'Corecție completă a vopselei. Elimină zgârieturile fine, urmele de vârtej și oxidarea ușoară. Finisaj oglindă.','s2.dur':'6-8 ore',
    's3.name':'Restaurare Faruri','s3.desc':'Faruri îngălbenite sau opace restaurate la claritate originală. Protecție UV inclusă pentru durabilitate 1-2 ani.','s3.dur':'2-3 ore',
    's4.name':'Protecție Ceramică','s4.desc':'Strat ceramic profesional care protejează vopseaua până la 2 ani. Efect hidrofob extrem, murdăria nu mai aderă.','s4.dur':'1 zi',
    'svc.book':'Rezervă',
    'sec.gal.label':'Rezultate reale',
    'sec.gal.title':'Înainte &amp; <span class="shimmer">După</span>',
    'sec.gal.sub':'Adaugă pozele tale reale cu lucrări realizate pentru maximum de impact.',
    'gal.t1':'Înainte / După','gal.t2':'Polish 2 etape','gal.t3':'Restaurare faruri',
    'gal.t4':'Înainte / După','gal.t5':'Protecție ceramică','gal.t6':'Polish 1 etapă',
    'gal.add':'Adaugă poza ta',
    'sec.book.label':'Programare','sec.book.title':'Rezervă O Zi',
    'sec.book.sub':'Alege o zi disponibilă din calendar și completează datele. Confirmare în maxim 2 ore.',
    'legend.av':'Disponibil','legend.full':'Ocupat','legend.na':'Indisponibil',
    'cal.date.label':'Data selectată','cal.date.empty':'Selectează o zi verde din calendar',
    'form.name':'Nume complet *','form.phone':'Telefon *','form.car':'Model mașină *',
    'form.service':'Serviciu dorit *','form.time':'Ora dorită *',
    'form.notes':'Observații (opțional)','form.submit':'Trimite Rezervarea →',
    'ph.name':'Ion Popescu','ph.phone':'+373 78 343 823',
    'ph.car':'ex: Volkswagen Golf 2018','ph.notes':'Descrie starea vopselei, zone cu probleme...',
    'opt.placeholder':'Alege serviciul...','opt.time':'Alege ora...',
    'opt.s1':'Polish O Etapă — 500 MDL','opt.s2':'Polish 2 Etape — 800 MDL',
    'opt.s3':'Restaurare Faruri — 200 MDL','opt.s4':'Protecție Ceramică — 1200 MDL',
    'success.title':'Rezervare Trimisă!',
    'success.desc':'Te voi contacta în maxim 2 ore pe numărul furnizat pentru confirmare. Mulțumesc!',
    'sec.about.label':'Cine sunt','sec.about.title1':'Pasionat de','sec.about.title2':'Detailing Auto',
    'about.intro':'Sunt <strong>pasionat de mașini</strong> și de perfecțiunea pe care o poate aduce un detailing bine făcut. Lucrez în fiecare weekend cu <strong>echipament profesional</strong> și produse de calitate pentru a reda mașinii tale strălucirea originală.',
    'feat.1.title':'Echipament Profesional','feat.1.desc':'Mașini DA orbitale, paste de corecție și produse de protecție de ultimă generație.',
    'feat.2.title':'Timp & Atenție','feat.2.desc':'O singură mașină pe zi — fiecare client primește atenție completă, fără grabă.',
    'feat.3.title':'Preț Corect','feat.3.desc':'Calitate de service la prețuri accesibile. Fără costuri ascunse.',
    'sec.cont.label':'Găsește-ne','sec.cont.title':'Contact & Program',
    'cont.phone.label':'Telefon / WhatsApp','cont.email.label':'Email / Gmail',
    'cont.loc.label':'Locație','cont.loc.val':'Chișinău, Moldova','cont.ig.label':'Instagram',
    'sch.weekdays':'Luni — Vineri','sch.na':'Indisponibil','sch.sat':'Sâmbătă',
    'sch.sun':'Duminică','sch.vac':'Vacanță / Concediu','sch.hours':'La cerere',
    'footer.copy':'© 2025 CraftGloss — Detailing Auto Profesional în Chișinău',
    'footer.home':'Acasă','footer.services':'Servicii','footer.booking':'Rezervare',
    'err.name':'Introduceți numele complet','err.phone':'Introduceți un număr valid',
    'err.car':'Introduceți modelul mașinii','err.service':'Alegeți un serviciu',
    'err.time':'Alegeți ora dorită',
    'toast.booked':'Rezervare trimisă cu succes!','toast.blocked':'Ziua a fost blocată.',
    'toast.unblocked':'Ziua a fost deblocată.','toast.deleted':'Rezervarea a fost ștearsă.',
    'toast.csv':'Export CSV descărcat.'
  },
  ru: {
    'nav.services':'Услуги','nav.gallery':'Галерея','nav.about':'О нас',
    'nav.contact':'Контакты','nav.cta':'Записаться','mob.cta':'Записаться →',
    'hero.badge':'Работаем в Субботу и Воскресенье',
    'hero.l1':'Ваш','hero.l2':'Автомобиль','hero.l3':'Заслуживает',
    'hero.desc':'Профессиональные услуги <strong>полировки и детейлинга</strong> у вас дома. Убираем царапины, восстанавливаем фары и защищаем лакокрасочное покрытие.',
    'hero.btn1':'Записаться','hero.btn2':'Наши услуги',
    'hero.stat1':'Гарантия качества','hero.stat2':'Лет опыта','hero.stat3':'Обработанных авто',
    'hero.scroll':'Листать',
    'sec.svc.label':'Что предлагаем','sec.svc.title':'Наши Услуги',
    'sec.svc.sub':'Каждый автомобиль получает внимание, которого заслуживает, независимо от состояния покрытия.',
    's1.name':'Полировка 1 ступень','s1.desc':'Идеально для авто с хорошим покрытием. Устраняет микроцарапины от мойки и восстанавливает блеск.','s1.dur':'4-5 ч.',
    's2.name':'Полировка 2 ступени','s2.desc':'Полная коррекция покрытия. Устраняет царапины, голограммы и лёгкое окисление. Зеркальный финиш.','s2.dur':'6-8 ч.',
    's3.name':'Восстановление фар','s3.desc':'Пожелтевшие или мутные фары восстановлены до первоначальной прозрачности. UV-защита на 1-2 года.','s3.dur':'2-3 ч.',
    's4.name':'Керамическое покрытие','s4.desc':'Профессиональная керамика защищает покрытие до 2 лет. Гидрофобный эффект — грязь не прилипает.','s4.dur':'1 день',
    'svc.book':'Записаться',
    'sec.gal.label':'Реальные результаты',
    'sec.gal.title':'До &amp; <span class="shimmer">После</span>',
    'sec.gal.sub':'Добавьте свои реальные фото с выполненными работами для максимального эффекта.',
    'gal.t1':'До / После','gal.t2':'Полировка 2 ступени','gal.t3':'Восстановление фар',
    'gal.t4':'До / После','gal.t5':'Керамическое покрытие','gal.t6':'Полировка 1 ступень',
    'gal.add':'Добавить фото',
    'sec.book.label':'Запись','sec.book.title':'Записаться',
    'sec.book.sub':'Выберите доступный день в календаре и заполните данные. Подтверждение в течение 2 часов.',
    'legend.av':'Доступно','legend.full':'Занято','legend.na':'Недоступно',
    'cal.date.label':'Выбранная дата','cal.date.empty':'Выберите зелёный день в календаре',
    'form.name':'Полное имя *','form.phone':'Телефон *','form.car':'Модель автомобиля *',
    'form.service':'Желаемая услуга *','form.time':'Желаемое время *',
    'form.notes':'Примечания (необязательно)','form.submit':'Отправить запись →',
    'ph.name':'Иван Иванов','ph.phone':'+373 78 343 823',
    'ph.car':'напр: Volkswagen Golf 2018','ph.notes':'Опишите состояние покрытия, проблемные зоны...',
    'opt.placeholder':'Выберите услугу...','opt.time':'Выберите время...',
    'opt.s1':'Полировка 1 ступень — 500 MDL','opt.s2':'Полировка 2 ступени — 800 MDL',
    'opt.s3':'Восстановление фар — 200 MDL','opt.s4':'Керамическое покрытие — 1200 MDL',
    'success.title':'Запись отправлена!',
    'success.desc':'Свяжусь с вами в течение 2 часов по указанному номеру для подтверждения. Спасибо!',
    'sec.about.label':'Кто я','sec.about.title1':'Увлечённый','sec.about.title2':'Детейлингом',
    'about.intro':'Я <strong>увлечён автомобилями</strong> и совершенством, которое может принести качественный детейлинг. Каждые выходные работаю с <strong>профессиональным оборудованием</strong> и качественными продуктами для восстановления блеска вашего авто.',
    'feat.1.title':'Проф. оборудование','feat.1.desc':'Орбитальные полировальные машины, корректирующие пасты и средства защиты последнего поколения.',
    'feat.2.title':'Время и внимание','feat.2.desc':'Только один автомобиль в день — каждый клиент получает полное внимание без спешки.',
    'feat.3.title':'Честная цена','feat.3.desc':'Качество сервиса по доступным ценам. Без скрытых расходов.',
    'sec.cont.label':'Найдите нас','sec.cont.title':'Контакты и График',
    'cont.phone.label':'Телефон / WhatsApp','cont.email.label':'Email / Gmail',
    'cont.loc.label':'Местоположение','cont.loc.val':'Кишинёв, Молдова','cont.ig.label':'Instagram',
    'sch.weekdays':'Понедельник — Пятница','sch.na':'Недоступно','sch.sat':'Суббота',
    'sch.sun':'Воскресенье','sch.vac':'Отпуск / Каникулы','sch.hours':'По запросу',
    'footer.copy':'© 2025 CraftGloss — Профессиональный детейлинг в Кишинёве',
    'footer.home':'Главная','footer.services':'Услуги','footer.booking':'Запись',
    'err.name':'Введите полное имя','err.phone':'Введите корректный номер',
    'err.car':'Введите модель автомобиля','err.service':'Выберите услугу',
    'err.time':'Выберите желаемое время',
    'toast.booked':'Запись успешно отправлена!','toast.blocked':'День заблокирован.',
    'toast.unblocked':'День разблокирован.','toast.deleted':'Запись удалена.',
    'toast.csv':'CSV экспорт скачан.'
  },
  en: {
    'nav.services':'Services','nav.gallery':'Gallery','nav.about':'About',
    'nav.contact':'Contact','nav.cta':'Book now','mob.cta':'Book now →',
    'hero.badge':'Available Saturday & Sunday',
    'hero.l1':'Your Car','hero.l2':'Deserves','hero.l3':'Perfection',
    'hero.desc':'Professional <strong>car polishing & detailing</strong> services at your home. We remove scratches, restore headlights and protect your paint with premium-quality results.',
    'hero.btn1':'Book a day','hero.btn2':'Our services',
    'hero.stat1':'Satisfaction guaranteed','hero.stat2':'Years of experience','hero.stat3':'Cars treated',
    'hero.scroll':'Scroll',
    'sec.svc.label':'What we offer','sec.svc.title':'Our Services',
    'sec.svc.sub':'Every car gets the attention it deserves, regardless of paint condition.',
    's1.name':'One-Stage Polish','s1.desc':'Ideal for cars with good paintwork. Removes micro-scratches from washing and restores the original shine.','s1.dur':'4-5 hrs',
    's2.name':'Two-Stage Polish','s2.desc':'Full paint correction. Removes fine scratches, swirl marks and light oxidation. Mirror finish.','s2.dur':'6-8 hrs',
    's3.name':'Headlight Restoration','s3.desc':'Yellowed or hazy headlights restored to original clarity. UV protection included for 1-2 year durability.','s3.dur':'2-3 hrs',
    's4.name':'Ceramic Coating','s4.desc':'Professional ceramic layer that protects paint up to 2 years. Extreme hydrophobic effect — dirt doesn\'t stick.','s4.dur':'1 day',
    'svc.book':'Book',
    'sec.gal.label':'Real results',
    'sec.gal.title':'Before &amp; <span class="shimmer">After</span>',
    'sec.gal.sub':'Add your real photos of completed work for maximum impact.',
    'gal.t1':'Before / After','gal.t2':'Two-stage polish','gal.t3':'Headlight restoration',
    'gal.t4':'Before / After','gal.t5':'Ceramic coating','gal.t6':'One-stage polish',
    'gal.add':'Add your photo',
    'sec.book.label':'Booking','sec.book.title':'Book A Day',
    'sec.book.sub':'Choose an available day from the calendar and fill in your details. Confirmation within 2 hours.',
    'legend.av':'Available','legend.full':'Full','legend.na':'Unavailable',
    'cal.date.label':'Selected date','cal.date.empty':'Select a green day from the calendar',
    'form.name':'Full name *','form.phone':'Phone *','form.car':'Car model *',
    'form.service':'Service *','form.time':'Preferred time *',
    'form.notes':'Notes (optional)','form.submit':'Send Booking →',
    'ph.name':'John Smith','ph.phone':'+373 78 343 823',
    'ph.car':'e.g. Volkswagen Golf 2018','ph.notes':'Describe paint condition, problem areas...',
    'opt.placeholder':'Choose service...','opt.time':'Choose time...',
    'opt.s1':'One-Stage Polish — 500 MDL','opt.s2':'Two-Stage Polish — 800 MDL',
    'opt.s3':'Headlight Restoration — 200 MDL','opt.s4':'Ceramic Coating — 1200 MDL',
    'success.title':'Booking Sent!',
    'success.desc':'I\'ll contact you within 2 hours on the provided number for confirmation. Thank you!',
    'sec.about.label':'Who I am','sec.about.title1':'Passionate about','sec.about.title2':'Auto Detailing',
    'about.intro':'I am <strong>passionate about cars</strong> and the perfection that a well-done detailing can bring. Every weekend I work with <strong>professional equipment</strong> and quality products to restore your car\'s original shine.',
    'feat.1.title':'Professional Equipment','feat.1.desc':'Orbital DA machines, correction pastes and next-generation protection products.',
    'feat.2.title':'Time & Attention','feat.2.desc':'One car per day — every client gets full attention, no rush.',
    'feat.3.title':'Fair Price','feat.3.desc':'Service quality at accessible prices. No hidden costs.',
    'sec.cont.label':'Find us','sec.cont.title':'Contact & Schedule',
    'cont.phone.label':'Phone / WhatsApp','cont.email.label':'Email / Gmail',
    'cont.loc.label':'Location','cont.loc.val':'Chișinău, Moldova','cont.ig.label':'Instagram',
    'sch.weekdays':'Monday — Friday','sch.na':'Unavailable','sch.sat':'Saturday',
    'sch.sun':'Sunday','sch.vac':'Holiday / Vacation','sch.hours':'On request',
    'footer.copy':'© 2025 CraftGloss — Professional Auto Detailing in Chișinău',
    'footer.home':'Home','footer.services':'Services','footer.booking':'Booking',
    'err.name':'Please enter your full name','err.phone':'Please enter a valid phone number',
    'err.car':'Please enter your car model','err.service':'Please select a service',
    'err.time':'Please choose your preferred time',
    'toast.booked':'Booking sent successfully!','toast.blocked':'Day has been blocked.',
    'toast.unblocked':'Day has been unblocked.','toast.deleted':'Booking has been deleted.',
    'toast.csv':'CSV export downloaded.'
  }
};

const MONTHS_T = {
  ro: ['Ianuarie','Februarie','Martie','Aprilie','Mai','Iunie','Iulie','August','Septembrie','Octombrie','Noiembrie','Decembrie'],
  ru: ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
  en: ['January','February','March','April','May','June','July','August','September','October','November','December']
};

const DAYS_SHORT_T = {
  ro: ['Lu','Ma','Mi','Jo','Vi','Sâ','Du'],
  ru: ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],
  en: ['Mo','Tu','We','Th','Fr','Sa','Su']
};

const DAYS_LONG_T = {
  ro: ['Duminică','Luni','Marți','Miercuri','Joi','Vineri','Sâmbătă'],
  ru: ['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'],
  en: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
};

const SVC_T = {
  ro: { polish1:'Polish O Etapă — 500 MDL', polish2:'Polish 2 Etape — 800 MDL', faruri:'Restaurare Faruri — 200 MDL', ceramic:'Protecție Ceramică — 1200 MDL' },
  ru: { polish1:'Полировка 1 ступень — 500 MDL', polish2:'Полировка 2 ступени — 800 MDL', faruri:'Восстановление фар — 200 MDL', ceramic:'Керамическое покрытие — 1200 MDL' },
  en: { polish1:'One-Stage Polish — 500 MDL', polish2:'Two-Stage Polish — 800 MDL', faruri:'Headlight Restoration — 200 MDL', ceramic:'Ceramic Coating — 1200 MDL' }
};

/* ----------------------------------------------------------------
   STATE
---------------------------------------------------------------- */
let currentMonth = new Date().getMonth();
let currentYear  = new Date().getFullYear();
let selectedDate = null;
let maxSlots     = parseInt(localStorage.getItem('cg_slots')    || '1');
let blocked      = JSON.parse(localStorage.getItem('cg_blocked') || '[]');
let bookings     = JSON.parse(localStorage.getItem('cg_bookings')|| '[]');
let adminIn      = false;
// Întotdeauna română ca default — utilizatorul poate schimba manual
let currentLang  = localStorage.getItem('cg_lang') || 'ro';

/* ----------------------------------------------------------------
   DOM CACHE
---------------------------------------------------------------- */
const elProgressBar    = document.getElementById('progressBar');
const elMainNav        = document.getElementById('mainNav');
const elBackTop        = document.getElementById('backTop');
const elWaBtn          = document.getElementById('waBtn');
const elCalMonth       = document.getElementById('calMonth');
const elCalCells       = document.getElementById('calCells');
const elCalDaysHeader  = document.getElementById('calDaysHeader');
const elSelectedDate   = document.getElementById('selectedDateDisplay');
const elSubmitBtn      = document.getElementById('submitBtn');
const elSuccessMsg     = document.getElementById('successMsg');
const elFname          = document.getElementById('fname');
const elFphone         = document.getElementById('fphone');
const elFcar           = document.getElementById('fcar');
const elFservice       = document.getElementById('fservice');
const elFtime          = document.getElementById('ftime');
const elFnotes         = document.getElementById('fnotes');
const elCharCount      = document.getElementById('charCount');
const elToastContainer = document.getElementById('toastContainer');
const elMobileNav      = document.getElementById('mobileNav');
const elMobMenuBtn     = document.getElementById('mobMenuBtn');
const elBookingBadge   = document.getElementById('bookingBadge');

/* ================================================================
   EMAILJS INIT
================================================================ */
if (EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

/* ================================================================
   LOADER
================================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('out');
    runCounters();
  }, 1700);
});

/* ================================================================
   THEME
================================================================ */
const html = document.documentElement;
html.setAttribute('data-theme', localStorage.getItem('cg_theme') || 'dark');

function toggleTheme() {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('cg_theme', next);
}

document.getElementById('themeBtnDesk').addEventListener('click', toggleTheme);
document.getElementById('themeBtnMob').addEventListener('click', toggleTheme);

/* ================================================================
   LANGUAGE
================================================================ */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('cg_lang', lang);
  html.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = T[lang][el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const v = T[lang][el.dataset.i18nHtml];
    if (v !== undefined) el.innerHTML = v;
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const v = T[lang][el.dataset.i18nPh];
    if (v !== undefined) el.placeholder = v;
  });

  // Calendar day-header labels
  const dayNodes = elCalDaysHeader.querySelectorAll('.cal-day-name');
  DAYS_SHORT_T[lang].forEach((d, i) => { if (dayNodes[i]) dayNodes[i].textContent = d; });
  dayNodes.forEach((el, i) => el.classList.toggle('we', i >= 5));

  // Lang buttons active state
  document.querySelectorAll('.lang-btn').forEach(btn =>
    btn.classList.toggle('active', btn.dataset.lang === lang)
  );

  renderCal();

  if (selectedDate) {
    const d = new Date(selectedDate + 'T00:00:00');
    elSelectedDate.textContent = DAYS_LONG_T[lang][d.getDay()] + ', ' + fmtDisplay(selectedDate);
    elSelectedDate.classList.remove('empty');
  }

  if (adminIn) renderAdmin();
}

document.querySelectorAll('.lang-btn').forEach(btn =>
  btn.addEventListener('click', () => applyLang(btn.dataset.lang))
);

/* ================================================================
   SCROLL: PROGRESS + NAV + BACK-TO-TOP + WA
================================================================ */
window.addEventListener('scroll', () => {
  const s = document.documentElement.scrollTop;
  const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  elProgressBar.style.width = (s / h * 100) + '%';
  elMainNav.classList.toggle('scrolled', s > 70);
  elBackTop.classList.toggle('show', s > 400);
  elWaBtn.classList.toggle('show', s > 200);
}, { passive: true });

/* ================================================================
   SCROLL SPY
================================================================ */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-center a[href^="#"]');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a =>
          a.classList.toggle('active', a.getAttribute('href') === '#' + id)
        );
      }
    });
  }, { threshold: 0.25, rootMargin: '-80px 0px -55% 0px' });
  sections.forEach(s => spy.observe(s));
})();

/* ================================================================
   CUSTOM CURSOR
================================================================ */
if (window.matchMedia('(pointer:fine)').matches) {
  const cur  = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  });

  (function loopRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loopRing);
  })();

  document.querySelectorAll('a,button,.service-card,.gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('cursor-expand'));
    el.addEventListener('mouseleave', () => ring.classList.remove('cursor-expand'));
  });
}

/* ================================================================
   PARTICLES
================================================================ */
(function initParticles() {
  const c   = document.getElementById('particles-canvas');
  const ctx = c.getContext('2d');
  const pts = [];

  function resize() { c.width = window.innerWidth; c.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function mkParticle() {
    const cols = ['224,32,32','201,168,76','200,190,180'];
    return {
      x:    Math.random() * c.width,
      y:    c.height + 10,
      r:    Math.random() * 2.5 + 0.5,
      spd:  Math.random() * 0.7 + 0.25,
      drft: (Math.random() - 0.5) * 0.4,
      op:   Math.random() * 0.35 + 0.08,
      col:  cols[Math.floor(Math.random() * cols.length)]
    };
  }

  for (let i = 0; i < 35; i++) {
    const p = mkParticle(); p.y = Math.random() * c.height; pts.push(p);
  }

  (function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    pts.forEach((p, i) => {
      p.y -= p.spd; p.x += p.drft;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fillStyle = 'rgba(' + p.col + ',' + p.op + ')';
      ctx.fill();
      if (p.y < -10) pts[i] = mkParticle();
    });
    requestAnimationFrame(draw);
  })();
})();

/* ================================================================
   SCROLL REVEAL
================================================================ */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(el => revealObs.observe(el));

/* ================================================================
   COUNTER ANIMATION
================================================================ */
function runCounters() {
  document.querySelectorAll('.cnt').forEach(el => {
    const target = parseInt(el.dataset.to);
    const start  = Date.now();
    (function upd() {
      const prog = Math.min((Date.now() - start) / 1800, 1);
      const ease = 1 - Math.pow(1 - prog, 3);
      el.textContent = Math.floor(ease * target);
      if (prog < 1) requestAnimationFrame(upd);
      else el.textContent = target;
    })();
  });
}

/* ================================================================
   RIPPLE EFFECT
================================================================ */
document.querySelectorAll('.btn-primary,.btn-submit,.svc-quick-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const el   = document.createElement('span');
    const sz   = Math.max(rect.width, rect.height);
    el.className = 'ripple-effect';
    el.style.cssText =
      'width:'  + sz + 'px;height:' + sz + 'px;' +
      'left:'   + (e.clientX - rect.left - sz / 2) + 'px;' +
      'top:'    + (e.clientY - rect.top  - sz / 2) + 'px';
    this.appendChild(el);
    setTimeout(() => el.remove(), 700);
  });
});

/* ================================================================
   3D CARD TILT
================================================================ */
function tilt(e, card) {
  const r  = card.getBoundingClientRect();
  const rx = ((e.clientY - r.top  - r.height / 2) / r.height) * -7;
  const ry = ((e.clientX - r.left - r.width  / 2) / r.width)  *  7;
  card.style.transition = 'background 0.3s';
  card.style.transform  = 'perspective(640px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateZ(10px)';
  card.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100) + '%');
  card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100) + '%');
}

function untilt(card) {
  card.style.transition = 'transform 0.55s ease, background 0.3s';
  card.style.transform  = '';
}

/* ================================================================
   MOBILE NAV
================================================================ */
elMobMenuBtn.addEventListener('click', () => {
  elMobileNav.classList.toggle('open');
  elMobMenuBtn.innerHTML = elMobileNav.classList.contains('open') ? '&#10005;' : '&#9776;';
});

function closeMob() {
  elMobileNav.classList.remove('open');
  elMobMenuBtn.innerHTML = '&#9776;';
}

/* ================================================================
   TOAST NOTIFICATIONS
================================================================ */
function showToast(msg, type = 'info', dur = 3500) {
  const icons = { success: '✅', error: '❌', info: '💬' };
  const toast = document.createElement('div');
  toast.className = 'toast t-' + type;
  toast.innerHTML =
    '<span class="toast-icon">' + (icons[type] || '💬') + '</span>' +
    '<span class="toast-text">' + msg + '</span>';
  elToastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 350);
  }, dur);
}

/* ================================================================
   QUICK BOOK (from service cards)
================================================================ */
function quickBook(svcValue) {
  elFservice.value = svcValue;
  document.getElementById('rezervare').scrollIntoView({ behavior: 'smooth' });
  checkBtn();
}

/* ================================================================
   CALENDAR
================================================================ */
function fmtDate(d) {
  return d.getFullYear() + '-' +
    String(d.getMonth() + 1).padStart(2, '0') + '-' +
    String(d.getDate()).padStart(2, '0');
}

function fmtDisplay(str, lang) {
  const [y, m, d] = str.split('-');
  return d + ' ' + MONTHS_T[lang || currentLang][parseInt(m) - 1] + ' ' + y;
}

function renderCal() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const max   = new Date(today); max.setMonth(max.getMonth() + 3);

  elCalMonth.textContent = MONTHS_T[currentLang][currentMonth] + ' ' + currentYear;

  const first = new Date(currentYear, currentMonth, 1);
  let   dow   = first.getDay();
  dow = dow === 0 ? 6 : dow - 1;

  const daysCount = new Date(currentYear, currentMonth + 1, 0).getDate();
  elCalCells.innerHTML = '';

  for (let i = 0; i < dow; i++) {
    const d = document.createElement('div');
    d.className = 'cal-cell empty';
    elCalCells.appendChild(d);
  }

  for (let n = 1; n <= daysCount; n++) {
    const date    = new Date(currentYear, currentMonth, n);
    const str     = fmtDate(date);
    const isWE    = date.getDay() === 0 || date.getDay() === 6;
    const isPast  = date < today;
    const isBeyond= date > max;
    const isBlk   = blocked.includes(str);
    const bkCount = bookings.filter(b => b.date === str).length;
    const isFull  = bkCount >= maxSlots;
    const isSel   = selectedDate === str;
    const isToday = date.getTime() === today.getTime();

    const d = document.createElement('div');
    d.textContent = n;
    d.className   = 'cal-cell';
    if (isToday) d.classList.add('today');

    if      (isSel)              d.classList.add('selected');
    else if (isPast || isBeyond) d.classList.add('past');
    else if (!isWE)              d.classList.add('unavailable');
    else if (isBlk)              d.classList.add('blocked');
    else if (isFull)             d.classList.add('full');
    else {
      d.classList.add('available');
      d.onclick = () => pickDate(str, date);
    }

    elCalCells.appendChild(d);
  }
}

function changeMonth(dir) {
  currentMonth += dir;
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  if (currentMonth < 0)  { currentMonth = 11; currentYear--; }
  renderCal();
}

function pickDate(str, obj) {
  selectedDate = str;
  elSelectedDate.textContent = DAYS_LONG_T[currentLang][obj.getDay()] + ', ' + fmtDisplay(str);
  elSelectedDate.classList.remove('empty');
  renderCal();
  checkBtn();

  if (window.innerWidth <= 900) {
    setTimeout(() => {
      document.querySelector('.booking-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 280);
  }
}

/* ================================================================
   BOOKING FORM
================================================================ */
function checkBtn() {
  const ok =
    selectedDate &&
    elFname.value.trim() &&
    elFphone.value.trim() &&
    elFcar.value.trim() &&
    elFservice.value &&
    elFtime.value;
  elSubmitBtn.disabled = !ok;
}

[elFname, elFphone, elFcar, elFservice, elFtime].forEach(el =>
  el.addEventListener('input', checkBtn)
);

elFnotes.addEventListener('input', () => {
  elCharCount.textContent = elFnotes.value.length;
});

function validateForm() {
  const lang = currentLang;
  let valid  = true;

  const setErr = (id, key) => {
    const el = document.getElementById('err-' + id);
    if (el) el.textContent = key ? T[lang][key] : '';
  };

  if (!elFname.value.trim())                                       { setErr('fname',   'err.name');    valid = false; } else setErr('fname',   null);
  if (!elFphone.value.trim() || elFphone.value.replace(/\D/g,'').length < 7) { setErr('fphone', 'err.phone');   valid = false; } else setErr('fphone',  null);
  if (!elFcar.value.trim())                                        { setErr('fcar',    'err.car');     valid = false; } else setErr('fcar',    null);
  if (!elFservice.value)                                           { setErr('fservice','err.service'); valid = false; } else setErr('fservice',null);
  if (!elFtime.value)                                              { setErr('ftime',   'err.time');    valid = false; } else setErr('ftime',   null);

  return valid;
}

function submitBooking() {
  if (!validateForm()) return;

  const bk = {
    id:      Date.now(),
    date:    selectedDate,
    time:    elFtime.value,
    name:    elFname.value.trim(),
    phone:   elFphone.value.trim(),
    car:     elFcar.value.trim(),
    service: elFservice.value,
    notes:   elFnotes.value.trim(),
    at:      new Date().toISOString()
  };

  bookings.push(bk);
  localStorage.setItem('cg_bookings', JSON.stringify(bookings));
  updateBadge();

  const dateRo = fmtDisplay(bk.date, 'ro');
  const svcRo  = SVC_T.ro[bk.service] || bk.service;

  // ── EmailJS: email automat, fără să se deschidă nimic la utilizator ──
  if (EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: OWNER_EMAIL,
      date:     dateRo,
      time:     bk.time,
      name:     bk.name,
      phone:    bk.phone,
      car:      bk.car,
      service:  svcRo,
      notes:    bk.notes || '—'
    }).catch(() => {
      // EmailJS a eșuat → fallback mailto
      sendMailto(bk, dateRo, svcRo);
    });
  } else {
    // EmailJS nu e configurat → deschide Gmail ca fallback
    sendMailto(bk, dateRo, svcRo);
  }

  resetForm();
}

function sendMailto(bk, dateRo, svcRo) {
  const subj = encodeURIComponent('Rezervare CraftGloss — ' + dateRo + ' ora ' + bk.time);
  const body = encodeURIComponent(
    'Rezervare nouă CraftGloss!\n\n' +
    'Data: '     + dateRo    + ' la ' + bk.time + '\n' +
    'Nume: '     + bk.name   + '\n' +
    'Telefon: '  + bk.phone  + '\n' +
    'Mașina: '   + bk.car    + '\n' +
    'Serviciu: ' + svcRo     + '\n' +
    (bk.notes ? 'Observații: ' + bk.notes + '\n' : '') +
    '\nTrimis la: ' + new Date().toLocaleString('ro-MD')
  );
  window.open('mailto:' + OWNER_EMAIL + '?subject=' + subj + '&body=' + body, '_blank');
}

function resetForm() {
  [elFname, elFphone, elFcar, elFservice, elFtime, elFnotes].forEach(el => el.value = '');
  elCharCount.textContent = '0';
  selectedDate = null;
  elSelectedDate.textContent = T[currentLang]['cal.date.empty'];
  elSelectedDate.classList.add('empty');
  elSubmitBtn.disabled = true;
  elSuccessMsg.classList.add('show');
  renderCal();
  showToast(T[currentLang]['toast.booked'], 'success');
  setTimeout(() => elSuccessMsg.classList.remove('show'), 8000);
}

/* ================================================================
   ADMIN
================================================================ */
function openAdmin() {
  document.getElementById('adminOverlay').classList.add('open');
  if (adminIn) renderAdmin();
}

function closeAdmin() {
  document.getElementById('adminOverlay').classList.remove('open');
}

function checkAdmin() {
  if (document.getElementById('adminPass').value === ADMIN_PASS) {
    adminIn = true;
    document.getElementById('adminLogin').style.display   = 'none';
    document.getElementById('adminContent').style.display = 'block';
    renderAdmin();
  } else {
    document.getElementById('loginError').style.display = 'block';
    const inp = document.getElementById('adminPass');
    inp.style.borderColor = 'var(--red)';
    setTimeout(() => inp.style.borderColor = '', 2000);
  }
}

function updateBadge() {
  if (elBookingBadge) elBookingBadge.textContent = bookings.length || '';
}

function renderAdmin() {
  document.getElementById('slotsNum').textContent = maxSlots;
  updateBadge();
  renderBlocked();
  renderBookings();
}

function changeSlots(dir) {
  maxSlots = Math.max(1, Math.min(10, maxSlots + dir));
  localStorage.setItem('cg_slots', maxSlots);
  document.getElementById('slotsNum').textContent = maxSlots;
  renderCal();
}

function blockDay() {
  const v = document.getElementById('blockDateInput').value;
  if (!v || blocked.includes(v)) return;
  blocked.push(v);
  localStorage.setItem('cg_blocked', JSON.stringify(blocked));
  renderBlocked(); renderCal();
  document.getElementById('blockDateInput').value = '';
  showToast(T[currentLang]['toast.blocked'], 'info');
}

function unblockDay(s) {
  blocked = blocked.filter(d => d !== s);
  localStorage.setItem('cg_blocked', JSON.stringify(blocked));
  renderBlocked(); renderCal();
  showToast(T[currentLang]['toast.unblocked'], 'info');
}

function renderBlocked() {
  const el = document.getElementById('blockedList');
  el.innerHTML = '';
  if (!blocked.length) {
    el.innerHTML = '<span style="font-size:13px;color:var(--muted)">—</span>';
    return;
  }
  blocked.sort().forEach(d => {
    const tag = document.createElement('div');
    tag.className = 'blocked-tag';
    tag.innerHTML = fmtDisplay(d) + ' <button onclick="unblockDay(\'' + d + '\')">&#10005;</button>';
    el.appendChild(tag);
  });
}

function deleteBooking(id) {
  bookings = bookings.filter(b => b.id !== id);
  localStorage.setItem('cg_bookings', JSON.stringify(bookings));
  renderBookings(); updateBadge(); renderCal();
  showToast(T[currentLang]['toast.deleted'], 'info');
}

function renderBookings() {
  const el  = document.getElementById('bookingsList');
  const svc = SVC_T[currentLang];

  if (!bookings.length) {
    el.innerHTML = '<div class="no-bookings">—</div>';
    return;
  }

  el.innerHTML = '';
  [...bookings].sort((a, b) => a.date.localeCompare(b.date)).forEach(bk => {
    const item = document.createElement('div');
    item.className = 'booking-item';
    item.innerHTML =
      '<div class="booking-date">' + fmtDisplay(bk.date) + (bk.time ? ' · ' + bk.time : '') + '</div>' +
      '<div class="booking-info">' +
        '<div class="booking-name">'    + bk.name  + '</div>' +
        '<div class="booking-details">&#128222; ' + bk.phone + ' &middot; &#128663; ' + bk.car + '</div>' +
        (bk.notes ? '<div class="booking-details" style="margin-top:2px">&#128172; ' + bk.notes + '</div>' : '') +
      '</div>' +
      '<div class="booking-svc">'       + (svc[bk.service] || bk.service) + '</div>' +
      '<button class="booking-del" onclick="deleteBooking(' + bk.id + ')" title="Șterge">&#10005;</button>';
    el.appendChild(item);
  });
}

function exportCSV() {
  if (!bookings.length) return;
  const svc  = SVC_T[currentLang];
  const esc  = v => '"' + String(v || '').replace(/"/g, '""') + '"';
  const head = ['ID','Data','Ora','Nume','Telefon','Masina','Serviciu','Observatii','Creat la'];
  const rows = [...bookings]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(b => [
      b.id, b.date, b.time || '—', esc(b.name), esc(b.phone), esc(b.car),
      esc(svc[b.service] || b.service), esc(b.notes),
      esc(new Date(b.at).toLocaleString('ro-MD'))
    ].join(','));

  const csv  = '\uFEFF' + [head.join(','), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = 'craftgloss-' + new Date().toISOString().slice(0, 10) + '.csv';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(T[currentLang]['toast.csv'], 'success');
}

document.getElementById('adminOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeAdmin();
});

/* ================================================================
   INIT
================================================================ */
applyLang(currentLang);
updateBadge();
