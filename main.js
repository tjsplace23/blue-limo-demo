// Sticky header on scroll
const hdr = document.getElementById('hdr');
if (hdr) {
  window.addEventListener('scroll', () => hdr.classList.toggle('scrolled', window.scrollY > 30));
}

// Scroll-reveal animations
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Video placeholder click (homepage)
document.querySelector('.video-frame')?.addEventListener('click', function () {
  this.innerHTML = '<div style="color:var(--gold);font-family:Inter;font-weight:600;text-align:center;padding:20px">▶ On the live site your video tour plays here.<br><span style="color:var(--muted);font-weight:400;font-size:.9rem">(YouTube / Vimeo / self-hosted)</span></div>';
});

// Mobile menu toggle (simple)
document.querySelector('.menu-btn')?.addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  if (!links) return;
  const open = links.style.display === 'flex';
  links.style.cssText = open ? '' : 'display:flex;position:absolute;top:100%;left:0;right:0;flex-direction:column;gap:14px;background:rgba(10,14,26,0.97);padding:22px 24px;border-bottom:1px solid var(--line);backdrop-filter:blur(14px);';
});
