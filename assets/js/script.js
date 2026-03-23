'use strict';

/* ─────────────────────────────────────────
   UTILITY
───────────────────────────────────────── */
const elementToggleFunc = (elem) => elem.classList.toggle('active');

/* ─────────────────────────────────────────
   WAVE BACKGROUND  (Lavender × Baby Pink)
───────────────────────────────────────── */
(function initWave() {
  const canvas = document.getElementById('wave-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  const waves = [
    { amp: 28, wl: 220, speed: 0.012, offset: 0,    color: 'hsla(270,65%,72%,0.22)' },
    { amp: 22, wl: 180, speed: 0.018, offset: 80,   color: 'hsla(330,70%,78%,0.18)' },
    { amp: 18, wl: 150, speed: 0.009, offset: 160,  color: 'hsla(290,55%,65%,0.15)' },
    { amp: 14, wl: 260, speed: 0.006, offset: 240,  color: 'hsla(310,60%,70%,0.12)' },
  ];

  function draw() {
    ctx.clearRect(0, 0, W, H);

    waves.forEach((w) => {
      // draw 5 spread lines per wave
      for (let spread = -2; spread <= 2; spread++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x++) {
          const y = H / 2 + spread * 22 +
            Math.sin((x + w.offset) / w.wl * Math.PI * 2) * w.amp;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth   = 1.5;
        ctx.stroke();
      }
      w.offset += w.speed * 80;
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  draw();
})();


/* ─────────────────────────────────────────
   PROTOCOL WATERMARK
───────────────────────────────────────── */
(function buildWatermark() {
  const container = document.getElementById('proto-watermark-inner');
  if (!container) return;

  const protocols = [
    'UART','SPI','I2C','CAN','MQTT','GPIO','ADC','DAC',
    'I2S','SDA','SCL','CLK','MOSI','MISO','CS','TX','RX',
    'ACK','NACK','START','STOP','BIT','BYTE','FRAME','PACKET',
    'BAUD','DMA','IRQ','ISR','NVIC','RTOS','TASK','QUEUE',
    'SEMAPHORE','MUTEX','TIMEOUT','BUFFER','RING','STACK',
    'HEAP','FLASH','EEPROM','OTP','BOOTLOADER','HAL','BSP',
    'TCP/IP','UDP','HTTP','TLS','BLE','ZIGBEE','RS232','RS485',
    'MODBUS','PROFIBUS','LINBUS','FLEXRAY','PWM','TIMER','WATCHDOG',
    'PLL','CRYSTAL','RCC','SYSCLK','HCLK','PCLK','VCC','GND',
    '3.3V','1.8V','I2C_ADDR','SPI_MODE0','CRC','CHECKSUM',
    'BITBANG','HALFDUP','FULLDUP','ENDIAN','MSB','LSB',
  ];

  // fill the container with repeated terms
  const count = 200;
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.textContent = protocols[i % protocols.length];
    container.appendChild(span);
  }
})();


/* ─────────────────────────────────────────
   SIDEBAR TOGGLE
───────────────────────────────────────── */
const sidebar    = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener('click', () => elementToggleFunc(sidebar));
}


/* ─────────────────────────────────────────
   TESTIMONIALS MODAL
───────────────────────────────────────── */
const testimonialsItems  = document.querySelectorAll('[data-testimonials-item]');
const modalContainer     = document.querySelector('[data-modal-container]');
const modalCloseBtn      = document.querySelector('[data-modal-close-btn]');
const overlayEl          = document.querySelector('[data-overlay]');
const modalImg           = document.querySelector('[data-modal-img]');
const modalTitle         = document.querySelector('[data-modal-title]');
const modalText          = document.querySelector('[data-modal-text]');

const testimonialsModalToggle = () => {
  if (!modalContainer) return;
  modalContainer.classList.toggle('active');
  if (overlayEl) overlayEl.classList.toggle('active');
};

testimonialsItems.forEach((item) => {
  item.addEventListener('click', () => {
    const avatar = item.querySelector('[data-testimonials-avatar]');
    const title  = item.querySelector('[data-testimonials-title]');
    const text   = item.querySelector('[data-testimonials-text]');
    if (modalImg)   { modalImg.src = avatar?.src || ''; modalImg.alt = avatar?.alt || ''; }
    if (modalTitle) modalTitle.innerHTML = title?.innerHTML || '';
    if (modalText)  modalText.innerHTML  = text?.innerHTML  || '';
    testimonialsModalToggle();
  });
});

if (modalCloseBtn) modalCloseBtn.addEventListener('click', testimonialsModalToggle);
if (overlayEl)     overlayEl.addEventListener('click', testimonialsModalToggle);


/* ─────────────────────────────────────────
   PORTFOLIO FILTER
───────────────────────────────────────── */
const selectEl    = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-selecct-value]');
const filterBtns  = document.querySelectorAll('[data-filter-btn]');

if (selectEl) {
  selectEl.addEventListener('click', () => elementToggleFunc(selectEl));
}

selectItems.forEach((item) => {
  item.addEventListener('click', () => {
    const val = item.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = item.innerText;
    if (selectEl)    elementToggleFunc(selectEl);
    filterFunc(val);
  });
});

const filterItems = document.querySelectorAll('[data-filter-item]');

function filterFunc(selectedValue) {
  filterItems.forEach((item) => {
    if (selectedValue === 'all' || selectedValue === item.dataset.category) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

let lastClickedBtn = filterBtns[0];

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = btn.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = btn.innerText;
    filterFunc(val);
    if (lastClickedBtn) lastClickedBtn.classList.remove('active');
    btn.classList.add('active');
    lastClickedBtn = btn;
  });
});


/* ─────────────────────────────────────────
   CONTACT FORM VALIDATION
───────────────────────────────────────── */
const contactForm   = document.querySelector('[data-form]');
const formInputsAll = document.querySelectorAll('[data-form-input]');
const formBtn       = document.querySelector('[data-form-btn]');

formInputsAll.forEach((input) => {
  input.addEventListener('input', () => {
    if (!contactForm || !formBtn) return;
    formBtn.disabled = !contactForm.checkValidity();
  });
});


/* ─────────────────────────────────────────
   PAGE NAVIGATION
───────────────────────────────────────── */
const navLinks = document.querySelectorAll('[data-nav-link]');
const pages    = document.querySelectorAll('[data-page]');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const target = link.innerText.toLowerCase();
    pages.forEach((page, i) => {
      if (target === page.dataset.page) {
        page.classList.add('active');
        navLinks[i].classList.add('active');
        window.scrollTo(0, 0);
      } else {
        page.classList.remove('active');
        navLinks[i].classList.remove('active');
      }
    });
  });
});


/* ─────────────────────────────────────────
   PROJECT COUNTER
───────────────────────────────────────── */
function updateProjectCount() {
  const countEl  = document.getElementById('project-count');
  const allItems = document.querySelectorAll('.project-item');
  if (countEl) countEl.textContent = `${allItems.length} project${allItems.length !== 1 ? 's' : ''}`;
}

updateProjectCount();


/* ─────────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────────── */
const toastEl = document.getElementById('toast');

function showToast(msg, duration = 2800) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), duration);
}


/* ─────────────────────────────────────────
   ADD PROJECT — MODAL OPEN/CLOSE
───────────────────────────────────────── */
const addProjectModal    = document.getElementById('addProjectModal');
const openAddProjectBtn  = document.getElementById('openAddProjectModal');
const closeAddProjectBtn = document.getElementById('closeAddProjectModal');
const cancelAddProjectBtn = document.getElementById('cancelAddProject');

function openModal()  { if (addProjectModal) addProjectModal.classList.add('active'); }
function closeModal() { if (addProjectModal) addProjectModal.classList.remove('active'); clearModalForm(); }
function clearModalForm() {
  ['proj-title','proj-category','proj-emoji','proj-desc','proj-tags','proj-github','proj-demo']
    .forEach((id) => { const el = document.getElementById(id); if (el) el.value = id === 'proj-category' ? 'embedded' : ''; });
}

if (openAddProjectBtn)   openAddProjectBtn.addEventListener('click', openModal);
if (closeAddProjectBtn)  closeAddProjectBtn.addEventListener('click', closeModal);
if (cancelAddProjectBtn) cancelAddProjectBtn.addEventListener('click', closeModal);

// close on overlay click
if (addProjectModal) {
  addProjectModal.addEventListener('click', (e) => {
    if (e.target === addProjectModal) closeModal();
  });
}

/* ESC to close */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});


/* ─────────────────────────────────────────
   ADD PROJECT — SAVE & RENDER
───────────────────────────────────────── */

// Protocol words for the no-image card background
const PROTO_WORDS = 'UART SPI I2C CAN MQTT GPIO ADC DAC DMA IRQ RTOS TASK QUEUE SEMAPHORE MUTEX TX RX ACK NACK BAUD FRAME PACKET BLE TCP MODBUS BOOTLOADER HAL BSP CLK MOSI MISO CS SDA SCL VCC GND PWM TIMER WATCHDOG CRC LSB MSB';

/**
 * Builds a project <li> element
 * @param {Object} p  project data
 * @param {boolean} custom  true = custom (deletable)
 */
function buildProjectItem(p, custom = false) {
  const li = document.createElement('li');
  li.className = `project-item active`;
  li.dataset.filterItem = '';
  li.dataset.category = p.category;

  // tags html
  const tagsHtml = p.tags
    ? p.tags.split(',').map(t => `<span class="tag">${t.trim()}</span>`).join('')
    : '';

  // links html
  let linksHtml = '';
  if (p.github) linksHtml += `<a href="${p.github}" target="_blank" rel="noopener" class="project-link-btn"><ion-icon name="logo-github"></ion-icon> GitHub</a>`;
  if (p.demo)   linksHtml += `<a href="${p.demo}"   target="_blank" rel="noopener" class="project-link-btn"><ion-icon name="open-outline"></ion-icon> Demo</a>`;

  const emoji = p.emoji || '🔌';
  const desc  = p.desc  || '';

  li.innerHTML = `
    <a href="${p.github || p.demo || '#'}" ${(p.github || p.demo) ? 'target="_blank" rel="noopener"' : ''}>
      <figure class="project-img no-img">
        <div class="proto-bg-text">${PROTO_WORDS}</div>
        <span class="project-emoji">${emoji}</span>
        <div class="project-item-icon-box"><ion-icon name="eye-outline"></ion-icon></div>
      </figure>
      <h3 class="project-title">${escHtml(p.title)}</h3>
      <p class="project-category">${capitalize(p.category)}</p>
      ${desc ? `<p style="font-size:12px;color:var(--light-gray-70);margin:5px 10px 0;line-height:1.5">${escHtml(desc)}</p>` : ''}
      ${tagsHtml  ? `<div class="project-tags">${tagsHtml}</div>` : ''}
      ${linksHtml ? `<div class="project-links">${linksHtml}</div>` : ''}
    </a>
    ${custom ? `<button class="delete-project-btn" title="Remove project" data-id="${p.id}"><ion-icon name="trash-outline"></ion-icon></button>` : ''}
  `;

  // delete handler
  if (custom) {
    const delBtn = li.querySelector('.delete-project-btn');
    delBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      deleteProject(p.id, li);
    });
  }

  return li;
}


/* ─────────────────────────────────────────
   LOCAL STORAGE — PROJECTS
───────────────────────────────────────── */
const LS_KEY = 'suresh_portfolio_projects';

function loadStoredProjects() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveStoredProjects(projects) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(projects)); } catch {}
}

function renderStoredProjects() {
  const list     = document.getElementById('project-list');
  if (!list) return;
  const projects = loadStoredProjects();
  projects.forEach((p) => {
    const li = buildProjectItem(p, true);
    list.appendChild(li);
  });
  updateProjectCount();
}

function deleteProject(id, liEl) {
  const projects = loadStoredProjects().filter(p => p.id !== id);
  saveStoredProjects(projects);
  liEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  liEl.style.opacity    = '0';
  liEl.style.transform  = 'scale(0.8)';
  setTimeout(() => { liEl.remove(); updateProjectCount(); }, 300);
  showToast('Project removed.');
}


/* Save button */
const saveProjectBtn = document.getElementById('saveProject');
if (saveProjectBtn) {
  saveProjectBtn.addEventListener('click', () => {
    const title    = document.getElementById('proj-title')?.value.trim();
    const category = document.getElementById('proj-category')?.value || 'embedded';
    const emoji    = document.getElementById('proj-emoji')?.value.trim()  || '🔌';
    const desc     = document.getElementById('proj-desc')?.value.trim()   || '';
    const tags     = document.getElementById('proj-tags')?.value.trim()   || '';
    const github   = document.getElementById('proj-github')?.value.trim() || '';
    const demo     = document.getElementById('proj-demo')?.value.trim()   || '';

    if (!title) {
      showToast('⚠️ Please enter a project title.', 2000);
      return;
    }

    const project = {
      id: Date.now().toString(),
      title, category, emoji, desc, tags, github, demo,
    };

    // Save
    const projects = loadStoredProjects();
    projects.push(project);
    saveStoredProjects(projects);

    // Render
    const list = document.getElementById('project-list');
    if (list) {
      const li = buildProjectItem(project, true);
      list.appendChild(li);
    }

    updateProjectCount();
    closeModal();
    showToast('✨ Project added successfully!');

    // Re-apply active filter
    const activeBtn = document.querySelector('[data-filter-btn].active');
    if (activeBtn) filterFunc(activeBtn.innerText.toLowerCase());
  });
}


/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */
function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}


/* ─────────────────────────────────────────
   SKILL PROGRESS ANIMATION
   (animate bars when Resume tab opens)
───────────────────────────────────────── */
(function initSkillAnimation() {
  const bars = document.querySelectorAll('.skill-progress-fill');
  const originalWidths = Array.from(bars).map(b => b.style.width);

  // set to 0 initially then animate on first view
  bars.forEach(b => { b.style.width = '0'; });

  function animateBars() {
    bars.forEach((b, i) => {
      setTimeout(() => { b.style.width = originalWidths[i]; }, i * 120);
    });
  }

  // observe when resume article becomes visible
  const resumeArticle = document.querySelector('[data-page="resume"]');
  if (!resumeArticle) return;

  let animated = false;
  const obs = new MutationObserver(() => {
    if (resumeArticle.classList.contains('active') && !animated) {
      animated = true;
      animateBars();
    }
  });
  obs.observe(resumeArticle, { attributes: true, attributeFilter: ['class'] });
})();


/* ─────────────────────────────────────────
   INIT — load persisted projects on startup
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderStoredProjects();
});

// also run immediately in case DOMContentLoaded already fired
if (document.readyState !== 'loading') {
  renderStoredProjects();
}