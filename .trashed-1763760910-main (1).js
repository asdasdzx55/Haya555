/* ...existing code... */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('.cards,.list,.tags,.timeline').forEach((c) => {
  c.classList.add('stagger');
  c.querySelectorAll(':scope > *').forEach((child, i) => child.style.setProperty('--i', i));
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

/* mobile nav toggle */
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

/* contact form: validate + mailto fallback */
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = document.documentElement.lang==='en' ? 'Please fill all fields correctly.' : 'يرجى ملء كل الحقول بشكل صحيح.';
      statusEl.textContent = msg; return;
    }
    statusEl.textContent = document.documentElement.lang==='en' ? 'Preparing to send...' : 'جارٍ التحضير للإرسال...';

    const subject = encodeURIComponent(`تواصل عبر الموقع — ${name}`);
    const body = encodeURIComponent(`الاسم: ${name}\nالبريد: ${email}\n\n${message}`);
    const mailto = `mailto:haya.khawatmi94@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;

    setTimeout(() => {
      statusEl.textContent = document.documentElement.lang==='en' ? 'Mail app opened to send your message.' : 'تم فتح تطبيق البريد لإرسال الرسالة.';
    }, 600);
  });
}

const toEn = document.getElementById('to-en');
if (toEn) {
  toEn.addEventListener('click', () => {
    document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr';
    const t = { '.nav-brand':'Haya Khawatmi','.hero-name':'Haya Khawatmi','.hero-title':'Jewelry Designer & Visual Artist','.hero-intro':'I draw inspiration from nature and historic places, turning it into art that reflects authenticity and beauty.','.hero .btn':'Contact Me','#about .section-header h2':'About','#education .section-header h2':'Education','#experience .section-header h2':'Experience','#skills .section-header h2':'Skills','#volunteering .section-header h2':'Volunteering','#contact .section-header h2':'Contact','.nav-list a[href="#about"]':'About','.nav-list a[href="#education"]':'Education','.nav-list a[href="#experience"]':'Experience','.nav-list a[href="#skills"]':'Skills','.nav-list a[href="#volunteering"]':'Volunteering','.nav-list a[href="#contact"]':'Contact','#contact-form label[for=name]':'Name','#contact-form label[for=email]':'Email','#contact-form label[for=message]':'Message','#contact-form input#name':'Your full name','#contact-form input#email':'example@mail.com','#contact-form textarea#message':'Write your message...','#contact-form .btn':'Send' };
    Object.entries(t).forEach(([s, txt]) => { const el = document.querySelector(s); if (el) { if (el.tagName==='INPUT'||el.tagName==='TEXTAREA') el.placeholder=txt; else el.textContent=txt; } });
  });
}

const header = document.querySelector('.site-header');
if (header) {
  const onHead = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onHead, { passive: true }); onHead();
}

const motif = document.querySelector('.hero-illustration svg');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motif && !reduce) {
  const onScroll = () => { const y = Math.min(window.scrollY * 0.06, 12); motif.style.transform = `translateY(${-y}px)`; };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}