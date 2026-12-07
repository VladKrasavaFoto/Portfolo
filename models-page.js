// Винесено з models.html (CSP без 'unsafe-inline')
(async () => {
  const manifest = await fetchManifest();
  const testimonials = manifest.testimonials || [];
  if (testimonials.length) {
    const section = document.getElementById('testimonials-page');
    const grid = document.getElementById('testimonials-grid-page');
    grid.innerHTML = testimonials.map(t => `
      <div class="testimonial-card">
        <p class="testimonial-quote">«${t.quote}»</p>
        <div class="testimonial-author">${t.name}${t.role ? ` <span>— ${t.role}</span>` : ''}</div>
      </div>
    `).join('');
    section.style.display = '';
  }
})();
