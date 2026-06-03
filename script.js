const terminalLines = [
  'Initializing intelligence workflow...',
  'Loading forensic modules...',
  'Correlating indicators...',
  'Parsing threat intelligence data...',
  'Building attack timeline...',
  'Detecting behavioral anomalies...',
  'Intelligence environment ready.'
];

const terminalOutput = document.getElementById('terminalOutput');
const terminalCursor = document.getElementById('terminalCursor');
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
const observerOptions = { threshold: 0.2 };

function typeTerminal(lines, index = 0) {
  if (index >= lines.length) {
    setTimeout(() => {
      terminalOutput.textContent += '\n$ system status: online';
    }, 500);
    return;
  }

  const line = lines[index];
  let current = '';
  let letter = 0;

  const interval = setInterval(() => {
    if (letter >= line.length) {
      clearInterval(interval);
      terminalOutput.textContent += current + '\n';
      setTimeout(() => typeTerminal(lines, index + 1), 500);
      return;
    }
    current += line[letter++];
    terminalOutput.textContent = terminalOutput.textContent.replace(/[^\n]*$/, current);
  }, 60);
}

function initializeTerminal() {
  terminalOutput.textContent = '$ booting secure node...\n';
  setTimeout(() => typeTerminal(terminalLines), 700);
}

function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach((element) => revealObserver.observe(element));
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-value');
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target) || 0;
      const duration = 1800;
      let start = 0;
      const step = Math.max(1, Math.floor(target / (duration / 30)));
      const counter = setInterval(() => {
        start += step;
        if (start >= target) {
          el.textContent = target;
          clearInterval(counter);
        } else {
          el.textContent = start;
        }
      }, 30);
      obs.unobserve(el);
    });
  }, observerOptions);

  counters.forEach((counter) => counterObserver.observe(counter));
}

function applyFilter(filter) {
  projectCards.forEach((card) => {
    const categories = card.dataset.category.split(' ');
    const visible = filter === 'all' || categories.includes(filter);
    card.style.display = visible ? 'grid' : 'none';
  });
}

function setupFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      applyFilter(button.dataset.filter);
    });
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setupContactForm() {
  const form = document.getElementById('contactForm');
  const nameField = document.getElementById('name');
  const emailField = document.getElementById('email');
  const messageField = document.getElementById('message');
  const feedback = document.getElementById('formFeedback');
  const errors = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    message: document.getElementById('messageError')
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    feedback.textContent = '';

    if (!nameField.value.trim()) {
      errors.name.textContent = 'Informe seu nome.';
      valid = false;
    } else {
      errors.name.textContent = '';
    }

    if (!validateEmail(emailField.value.trim())) {
      errors.email.textContent = 'Digite um e-mail válido.';
      valid = false;
    } else {
      errors.email.textContent = '';
    }

    if (!messageField.value.trim() || messageField.value.trim().length < 10) {
      errors.message.textContent = 'A mensagem precisa ter ao menos 10 caracteres.';
      valid = false;
    } else {
      errors.message.textContent = '';
    }

    if (!valid) return;

    feedback.textContent = 'Mensagem enviada com sucesso. Retornarei em breve.';
    form.reset();
  });
}

function createParticles() {
  const container = document.querySelector('.particle-set');
  const total = 28;
  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement('span');
    const size = Math.random() * 2 + 1;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDuration = `${18 + Math.random() * 16}s`;
    dot.style.opacity = `${0.15 + Math.random() * 0.45}`;
    container.appendChild(dot);
  }
}

function init() {
  initializeTerminal();
  revealOnScroll();
  initCounters();
  setupFilters();
  setupContactForm();
  createParticles();
}

window.addEventListener('DOMContentLoaded', init);
