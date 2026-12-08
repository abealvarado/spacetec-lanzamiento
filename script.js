const $ = id => document.getElementById(id);
const observer = new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const btn=document.querySelector('.menu-btn'), links=document.querySelector('.nav-links');
btn.addEventListener('click',()=>{const open=links.classList.toggle('open');btn.setAttribute('aria-expanded',open)});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');btn.setAttribute('aria-expanded','false')}));


const TEAM_PROFILES = [
  {
    "name": "Marco Francisco Martínez Diarte",
    "career": "Ingeniería en Nanotecnología y Materiales",
    "number": "01",
    "bio": "Responsable de la simulación de flujo en SolidWorks Flow Simulation y de la modelación del vuelo en MATLAB."
  },
  {
    "name": "Sofía Mendoza Lagunas",
    "career": "Ingeniería · enfoque Industrial",
    "number": "02",
    "bio": "Diseño del paracaídas, elaboración de prototipos y pruebas de descenso."
  },
  {
    "name": "María Fernanda Ruiz García",
    "career": "Ingeniería Industrial y de Sistemas",
    "number": "03",
    "bio": "Simulación, formulación de ecuaciones, prototipado, ensamble y lanzamiento."
  },
  {
    "name": "Christopher David Ramírez García",
    "career": "Ingeniería Industrial",
    "number": "04",
    "bio": "Búsqueda y adquisición de materiales y desarrollo general del diseño."
  },
  {
    "name": "Abraham Jaim Alvarado Estrada",
    "career": "Ingeniería Industrial y de Sistemas",
    "number": "05",
    "bio": "Diseñó piezas en SolidWorks, participó en las simulaciones y las pruebas, y fue responsable del sistema de recuperación."
  }
];

const profileModal = document.getElementById('profile-modal');
const profileName = document.getElementById('profile-name');
const profileCareer = document.getElementById('profile-career');
const profileBio = document.getElementById('profile-bio');
const profileClose = profileModal.querySelector('.profile-close');
let lastProfileTrigger = null;

function openProfile(index, trigger){
  const profile = TEAM_PROFILES[index];
  if(!profile) return;

  lastProfileTrigger = trigger || null;
  profileName.textContent = profile.name;
  profileCareer.textContent = profile.career;

  profileBio.replaceChildren();
  profile.bio.split(/\n\s*\n/).forEach(text => {
    const p = document.createElement('p');
    p.textContent = text.trim();
    profileBio.appendChild(p);
  });

  profileModal.classList.add('open');
  profileModal.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  profileClose.focus();
}

function closeProfile(){
  profileModal.classList.remove('open');
  profileModal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
  if(lastProfileTrigger) lastProfileTrigger.focus();
}

document.querySelectorAll('.profile-card').forEach(card => {
  card.addEventListener('click', () => openProfile(Number(card.dataset.profile), card));
  card.addEventListener('keydown', event => {
    if(event.key === 'Enter' || event.key === ' '){
      event.preventDefault();
      openProfile(Number(card.dataset.profile), card);
    }
  });
});

profileModal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProfile));
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && profileModal.classList.contains('open')) closeProfile();
});

// The audio control enables the ambient loop and the team card sounds together.
const audioButton = document.getElementById('site-audio');
const ambientPad = document.getElementById('ambient-pad');
const cardSound = new Audio('assets/perfil.mp3');
ambientPad.volume = 0.36;
cardSound.volume = 0.25;
let lastCardSound = -Infinity;

function updateAudioControl() {
  const playing = !ambientPad.paused;
  audioButton.setAttribute('aria-pressed', String(playing));
  audioButton.textContent = playing ? 'Silenciar audio' : 'Activar audio';
}

audioButton.addEventListener('click', () => {
  if (ambientPad.paused) {
    ambientPad.play().catch(updateAudioControl);
  } else {
    ambientPad.pause();
    cardSound.pause();
  }
});
ambientPad.addEventListener('playing', updateAudioControl);
ambientPad.addEventListener('pause', updateAudioControl);

function playCardSound() {
  const now = performance.now();
  if (ambientPad.paused || now - lastCardSound < 130) return;
  lastCardSound = now;
  cardSound.currentTime = 0;
  cardSound.play().catch(() => {});
}

document.querySelectorAll('.profile-card').forEach(card => {
  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') playCardSound();
  });
  card.addEventListener('focus', () => {
    if (card.matches(':focus-visible')) playCardSound();
  });
});