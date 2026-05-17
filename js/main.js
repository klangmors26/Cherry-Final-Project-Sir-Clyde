// ── Lightbox ──────────────────────────────────────────────
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lb-img');
  const cap = document.getElementById('lb-caption');
  if (!lb || !img) return;
  img.src = src;
  if (cap) cap.textContent = caption || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
  // Clear src after transition so old image doesn't flash on next open
  setTimeout(() => {
    const img = document.getElementById('lb-img');
    if (img) img.src = '';
  }, 300);
}

// Close lightbox when clicking backdrop (not the image)
document.addEventListener('click', function (e) {
  const lb = document.getElementById('lightbox');
  if (lb && e.target === lb) closeLightbox();
});

// Close lightbox with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// ── Sidebar ───────────────────────────────────────────────
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (!sidebar) return;
  sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('open');
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
}

// ── Exercise accordion ────────────────────────────────────
function toggleExercise(header) {
  const card = header.closest('.exercise-card');
  if (!card) return;
  const body = card.querySelector('.exercise-body');
  const chevron = header.querySelector('.ex-chevron');
  if (!body) return;
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  if (chevron) chevron.style.transform = isOpen ? '' : 'rotate(180deg)';
}

// ── Logout ────────────────────────────────────────────────
function doLogout() {
  sessionStorage.clear();
  // Navigate back to home (works from both home.html and activities/)
  const depth = window.location.pathname.includes('/activities/') ? '../' : '';
  window.location.href = depth + 'home.html';
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  // Restore student name everywhere it appears
  const name = sessionStorage.getItem('studentName') || 'Cherry Mae';
  ['sb-name', 'sb-avatar'].forEach(function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === 'sb-avatar') {
      el.textContent = name.charAt(0).toUpperCase();
    } else {
      el.textContent = name;
    }
  });
});
