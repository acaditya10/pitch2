// ============ NAV: mobile toggle ============
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ============ SCROLL PROGRESS ============
const progress = document.getElementById('navProgress');
function updateProgress() {
  const h = document.documentElement;
  const scrolled = h.scrollTop;
  const total = h.scrollHeight - h.clientHeight;
  const pct = total > 0 ? (scrolled / total) * 100 : 0;
  if (progress) progress.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// ============ ACTIVE NAV LINK ============
const sectionIds = ['foundations','summary','audit','opportunity','positioning','flywheel','funnel','ecosystem','pillars','operations','governance','vision'];
const linkMap = {};
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href && href.startsWith('#')) linkMap[href.slice(1)] = a;
});

function setActive() {
  let active = null;
  const threshold = window.innerHeight * 0.4;
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= threshold) active = id;
  }
  Object.values(linkMap).forEach(a => a.classList.remove('active'));
  if (active && linkMap[active]) linkMap[active].classList.add('active');
}
window.addEventListener('scroll', setActive, { passive: true });
setActive();

// ============ REVEAL ANIMATIONS ============
const revealTargets = document.querySelectorAll(
  '.section-head, .state-card, .outcome-strip, .pull-quote, .audit-card, .recommendation, .trend-row, .matrix, .opp-quote, .pv-card, .pyramid-wrap, .pos-insight, .flywheel-container, .fw-insight > div, .acca-row, .acca-note, .eco-diagram, .eco-flow, .pillar-card, .playbook, .exp-card, .assembly, .cal-day, .volume-strip, .test-col, .cadence-strip, .pipeline, .pipe-insight, .ugc-tree, .ugc-quality, .founder-col, .founder-macro, .tl-month, .wf-day, .wf-maxim, .os-step, .org-lead, .org-node, .kpi-pane, .kpi-legend, .rm-col, .rm-success, .grid-arch, .cf-card, .vision-manifesto, .vt-card, .vision-close, .checklist li'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => io.observe(el));
