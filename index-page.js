// Винесено з index.html (CSP без 'unsafe-inline')
(async () => {
  const grid = document.getElementById('sessions-grid');
  const manifest = await fetchManifest();
  const entries = Object.entries(manifest.sessions || {})
    .sort((a, b) => {
      const orderA = a[1].order !== undefined ? a[1].order : Number(a[0]);
      const orderB = b[1].order !== undefined ? b[1].order : Number(b[0]);
      return orderA - orderB;
    });

  if (!entries.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#666">Скоро тут з’являться нові роботи</p>';
    return;
  }

  grid.innerHTML = entries.map(([sid, s]) => {
    const cover = s.cover || (s.photos && s.photos[0]) || '';
    return `
      <a href="/s/${encodeURIComponent(sid)}" class="session-card">
        <img src="${cldOptimize(cover, 700)}" alt="${s.title}" loading="lazy">
        <div class="session-title">${s.title}</div>
      </a>
    `;
  }).join('');

  const testimonials = manifest.testimonials || [];
  if (testimonials.length) {
    const section = document.getElementById('testimonials');
    const tGrid = document.getElementById('testimonials-grid');
    tGrid.innerHTML = testimonials.map(t => `
      <div class="testimonial-card">
        <p class="testimonial-quote">«${t.quote}»</p>
        <div class="testimonial-author">${t.name}${t.role ? ` <span>— ${t.role}</span>` : ''}</div>
      </div>
    `).join('');
    section.style.display = '';
  }
})();
