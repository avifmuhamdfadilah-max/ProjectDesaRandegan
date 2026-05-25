/* ============================================================
   DESA KARANGASEM — SCRIPT.JS
   Modern Cinematic Village Profile Website 2026
   ============================================================ */

 
/* ===== 2. NAVBAR SCROLL EFFECT ===== */
// Navbar berubah saat di-scroll
const nav = document.getElementById('mainNav');
 
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  updateActiveNav();
  handleBackToTop();
});
 
 
/* ===== 3. SMOOTH SCROLL & ACTIVE NAV LINK ===== */
// Klik menu → scroll halus ke section tujuan
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      // Tutup mobile menu jika terbuka
      const bsCollapse = document.getElementById('navbarMenu');
      if (bsCollapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(bsCollapse)?.hide();
      }
    }
  });
});
 
// Update nav link aktif berdasarkan posisi scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let currentSection = '';
 
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      currentSection = sec.getAttribute('id');
    }
  });
 
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}
 
 
/* ===== 4. HERO PARALLAX EFFECT ===== */
// Efek parallax ringan pada background hero
const heroBg = document.getElementById('heroBg');
 
window.addEventListener('scroll', () => {
  if (heroBg) {
    const scrollY = window.scrollY;
    // Gerakkan background lebih lambat dari scroll (efek parallax)
    heroBg.style.transform = `translateY(${scrollY * 0.4}px) scale(1.1)`;
  }
});
 
// Set initial scale agar tidak ada celah saat parallax
if (heroBg) heroBg.style.transform = 'scale(1.1)';
 
 
/* ===== 5. HERO PARTICLES ===== */
// Buat partikel melayang di hero section
function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
 
  const colors = ['rgba(177,18,38,0.6)', 'rgba(212,160,23,0.4)', 'rgba(255,255,255,0.2)'];
  const count = 25;
 
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
 
    const size    = Math.random() * 4 + 1;
    const left    = Math.random() * 100;
    const delay   = Math.random() * 10;
    const dur     = Math.random() * 8 + 6;
    const dx      = (Math.random() - 0.5) * 200 + 'px';
    const color   = colors[Math.floor(Math.random() * colors.length)];
 
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      background: ${color};
      --dx: ${dx};
      animation-delay: ${delay}s;
      animation-duration: ${dur}s;
    `;
 
    container.appendChild(p);
  }
}
 
 
/* ===== 6. SCROLL REVEAL ANIMATION ===== */
// Animasi elemen saat discroll menggunakan IntersectionObserver
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
 
      // Trigger animasi khusus progress bar
      if (entry.target.classList.contains('chart-card')) {
        entry.target.querySelectorAll('.progress-fill').forEach(bar => {
          bar.classList.add('animated');
        });
      }
 
      // Trigger counter animation
      if (entry.target.classList.contains('stat-card')) {
        const counter = entry.target.querySelector('.counter');
        if (counter && !counter.classList.contains('counted')) {
          counter.classList.add('counted');
          animateCounter(counter);
        }
      }
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'
});
 
// Observe semua elemen reveal
document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .chart-card, .stat-card').forEach(el => {
  revealObserver.observe(el);
});
 
 
/* ===== 7. COUNTER ANIMATION ===== */
// Animasi angka bertambah (number counter)
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000; // ms
  const step = target / (duration / 16);
  let current = 0;
 
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    // Format dengan pemisah ribuan
    el.textContent = Math.floor(current).toLocaleString('id-ID');
  }, 16);
}
 
 
/* ===== 8. DONUT CHART - USIA PENDUDUK ===== */
// Gambar chart lingkaran menggunakan Canvas API
function drawDonutChart() {
  const canvas = document.getElementById('ageChart');
  if (!canvas) return;
 
  const ctx = canvas.getContext('2d');
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const outerR = 110;
  const innerR = 65;
 
  // Data distribusi usia
  const data = [
    { pct: 0.20, color: '#B11226' },  // Anak
    { pct: 0.22, color: '#D4A017' },  // Muda
    { pct: 0.19, color: '#e05070' },  // Dewasa
    { pct: 0.39, color: '#555555' },  // Lansia
  ];
 
  const gap = 0.04; // Jarak antar segmen (radian)
  let startAngle = -Math.PI / 2;
 
  // Animasi render chart
  let animProgress = 0;
  const totalDuration = 1200; // ms
  const startTime = performance.now();
 
  function render(now) {
    animProgress = Math.min((now - startTime) / totalDuration, 1);
    const easedProgress = easeOutCubic(animProgress);
 
    ctx.clearRect(0, 0, canvas.width, canvas.height);
 
    let angle = -Math.PI / 2;
    data.forEach((seg, i) => {
      const sweep = (seg.pct * 2 * Math.PI - gap) * easedProgress;
      const endAngle = angle + sweep;
 
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, angle, endAngle);
      ctx.arc(cx, cy, innerR, endAngle, angle, true);
      ctx.closePath();
      ctx.fillStyle = seg.color;
 
      // Glow effect
      ctx.shadowColor = seg.color;
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;
 
      angle += seg.pct * 2 * Math.PI;
    });
 
    // Teks tengah
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px Cormorant Garamond, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('1.259', cx, cy - 10);
    ctx.fillStyle = '#888888';
    ctx.font = '12px Outfit, sans-serif';
    ctx.fillText('Jiwa', cx, cy + 14);
 
    if (animProgress < 1) requestAnimationFrame(render);
  }
 
  requestAnimationFrame(render);
}
 
// Easing function
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}
 
// Trigger chart saat section terlihat
const statsSection = document.getElementById('statistik');
if (statsSection) {
  const chartObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      drawDonutChart();
      chartObserver.disconnect();
    }
  }, { threshold: 0.3 });
  chartObserver.observe(statsSection);
}
 
 
/* ===== 9. VISI MISI TABS ===== */
// Fungsi tab pada section profil desa
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.tab;
 
    // Hapus active dari semua tombol dan pane
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane-custom').forEach(p => p.classList.remove('active'));
 
    // Aktifkan yang diklik
    btn.classList.add('active');
    const pane = document.getElementById('tab-' + tabId);
    if (pane) pane.classList.add('active');
  });
});
 
 
/* ===== 10. FILTER UMKM ===== */
// Filter produk UMKM berdasarkan kategori
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
 
    // Update tombol aktif
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
 
    // Tampilkan/sembunyikan item
    document.querySelectorAll('.umkm-item').forEach(item => {
      const cat = item.dataset.cat;
      if (filter === 'all' || cat === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});
 
 
/* ===== 11. GALLERY LIGHTBOX ===== */
// Buka gambar galeri dalam popup lightbox
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose= document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
 
let galleryImages = [];
let currentIndex  = 0;
 
// Kumpulkan semua gambar galeri
document.querySelectorAll('.gallery-item').forEach((item, idx) => {
  galleryImages.push({
    src: item.dataset.src,
    alt: item.querySelector('img').alt
  });
 
  item.addEventListener('click', () => {
    currentIndex = idx;
    openLightbox(currentIndex);
  });
});
 
function openLightbox(index) {
  lightboxImg.src = galleryImages[index].src;
  lightboxImg.alt = galleryImages[index].alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
 
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
 
function showPrev() {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.src = galleryImages[currentIndex].src;
    lightboxImg.style.opacity = '1';
  }, 200);
}
 
function showNext() {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  lightboxImg.style.opacity = '0';
  setTimeout(() => {
    lightboxImg.src = galleryImages[currentIndex].src;
    lightboxImg.style.opacity = '1';
  }, 200);
}
 
// Transisi gambar lightbox
if (lightboxImg) {
  lightboxImg.style.transition = 'opacity 0.2s ease';
}
 
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxPrev)  lightboxPrev.addEventListener('click', showPrev);
if (lightboxNext)  lightboxNext.addEventListener('click', showNext);
 
// Tutup lightbox klik di luar gambar
if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}
 
// Navigasi dengan keyboard
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  showPrev();
  if (e.key === 'ArrowRight') showNext();
});
 
 
/* ===== 12. FORM VALIDASI ===== */
// Validasi input form kontak sebelum dikirim
function validateField(id, errId, rules) {
  const el  = document.getElementById(id);
  const err = document.getElementById(errId);
  const val = el ? el.value.trim() : '';
  let msg   = '';
 
  if (rules.required && !val) {
    msg = 'Field ini wajib diisi.';
  } else if (rules.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    msg = 'Format email tidak valid.';
  } else if (rules.phone && !/^08\d{8,12}$/.test(val)) {
    msg = 'Nomor HP harus diawali 08 dan 10–14 digit.';
  } else if (rules.minLen && val.length < rules.minLen) {
    msg = `Minimal ${rules.minLen} karakter.`;
  }
 
  if (el) el.classList.toggle('error', !!msg);
  if (err) err.textContent = msg;
  return !msg;
}
 
function submitForm() {
  const valid = [
    validateField('fNama',  'errNama',  { required: true, minLen: 3 }),
    validateField('fEmail', 'errEmail', { required: true, email: true }),
    validateField('fHp',    'errHp',    { required: true, phone: true }),
    validateField('fPesan', 'errPesan', { required: true, minLen: 10 }),
  ].every(Boolean);
 
  if (valid) {
    // Simulasi pengiriman (tanpa backend)
    const btn = document.getElementById('submitBtn');
    if (btn) {
      btn.innerHTML = '<i class="bi bi-hourglass-split"></i> <span>Mengirim...</span>';
      btn.disabled = true;
    }
 
    setTimeout(() => {
      document.getElementById('contactForm').style.display = 'none';
      document.getElementById('successMsg').style.display  = 'block';
    }, 1500);
  }
}
 
function resetForm() {
  // Kembalikan form ke kondisi awal
  ['fNama', 'fEmail', 'fHp', 'fPesan'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.value = ''; el.classList.remove('error'); }
  });
  ['errNama', 'errEmail', 'errHp', 'errPesan'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
 
  const btn = document.getElementById('submitBtn');
  if (btn) {
    btn.innerHTML = '<i class="bi bi-send-fill"></i> <span>Kirim Pesan</span>';
    btn.disabled = false;
  }
 
  document.getElementById('contactForm').style.display = 'block';
  document.getElementById('successMsg').style.display  = 'none';
}
 
// Validasi real-time saat user mengetik
['fNama', 'fEmail', 'fHp', 'fPesan'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => {
    el.classList.remove('error');
    const errEl = document.getElementById('err' + id.substring(1));
    if (errEl) errEl.textContent = '';
  });
});
 
 
/* ===== 13. BACK TO TOP ===== */
const backToTop = document.getElementById('backToTop');
 
function handleBackToTop() {
  if (!backToTop) return;
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}
 
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
 
 
/* ===== 14. MOBILE MENU ANIMATION ===== */
// Animasi hamburger icon saat menu terbuka
const toggler = document.querySelector('.navbar-toggler');
const togglerIcon = document.querySelector('.nav-toggle-icon');
 
if (toggler && togglerIcon) {
  toggler.addEventListener('click', () => {
    const isOpen = toggler.getAttribute('aria-expanded') === 'true';
    togglerIcon.innerHTML = isOpen
      ? '<i class="bi bi-list"></i>'
      : '<i class="bi bi-x-lg"></i>';
  });
}
 
 
/* ===== 15. INISIALISASI AWAL ===== */
// Jalankan fungsi yang perlu berjalan saat halaman load
document.addEventListener('DOMContentLoaded', () => {
  updateActiveNav();
  handleBackToTop();
 
  // Set hero background awal
  if (heroBg) {
    heroBg.style.transform = 'scale(1.1)';
  }
});