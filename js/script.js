const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  }));
}

const projects = {
  pru: {
    number: 'PROJECT 01',
    title: 'PRU Life UK – Website Migration & Content Operations',
    meta: 'Company: Katapult Digital Corporation · Client: PRU Life UK',
    overview: 'Executed enterprise website migration and ongoing content operations for PRU Life UK in Adobe Experience Manager (AEM)—ensuring accurate page assembly, structured digital asset governance, and responsive cross-device quality prior to production release.',
    work: [
      'Authored, structured, and published insurance product pages and marketing layouts inside Adobe Experience Manager (AEM).',
      'Supported end-to-end website migration workflows, verifying content parity, layout alignment, and link integrity across migrated pages.',
      'Organized and maintained downloadable policy PDFs, product brochures, and web graphics in AEM Digital Asset Management (DAM).',
      'Built and updated reusable Experience Fragments—including global headers, footers, product navigation menus, and promotional pop-up banners.',
      'Configured interactive on-page tooltips to clarify financial and policy terms for end users.',
      'Conducted thorough desktop and mobile QA checks before publishing to prevent layout regressions and broken assets.'
    ],
    tools: ['Adobe Experience Manager (AEM)', 'AEM Digital Asset Management (DAM)', 'AEM Experience Fragments', 'Cross-Browser & Responsive QA Tools'],
    gallery: [
      { title: 'Published homepage', caption: 'Live PRU Life UK homepage showcasing authored hero banners, navigation structure, and responsive layout.', image: 'assets/prulifeuk-project/pru-life-uk-home-page-published.png' },
      { title: 'Product page', caption: 'Insurance product detail page built with modular AEM components, structured copy, and downloadable DAM resources.', image: 'assets/prulifeuk-project/pru-life-uk-product-page.png' },
      { title: 'Product navigation', caption: 'Global product navigation menu managed via reusable AEM Experience Fragments for consistent site-wide updates.', image: 'assets/prulifeuk-project/pru-life-uk-product-navigation.png' },
      { title: 'Experience Fragments', caption: 'Reusable Experience Fragment architecture used to streamline headers, footers, and promotional callouts.', image: 'assets/prulifeuk-project/pru-life-uk-exp-fragments.png' }
    ]
  },
  juniper: {
    number: 'PROJECT 02',
    title: 'Juniper Networks – Enterprise Website Content Management',
    meta: 'Company: Active Invite Software Corporation · Client: Juniper Networks',
    overview: 'Managed global enterprise website updates and multi-region localization workflows for Juniper Networks in Adobe Experience Manager (AEM)—coordinating monthly release batches, US catalog maintenance, and cross-functional QA escalation.',
    work: [
      'Executed recurring AEM content updates and production publishing across global enterprise product and solution pages.',
      'Delivered multilingual and localized page updates across APAC, Brazil, and the Netherlands while preserving regional formatting standards.',
      'Coordinated monthly localization release batches from staging review through scheduled production deployment.',
      'Maintained core US website content, including recurring monthly price list updates and product catalog adjustments.',
      'Performed pre-launch desktop and mobile QA across localized templates to catch spacing, typography, and link issues early.',
      'Tracked publishing tickets, QA findings, and cross-team escalations using Google Sheets, Wrike, and SharePoint.'
    ],
    tools: ['Adobe Experience Manager (AEM)', 'AEM Experience & Content Fragments', 'Wrike & SharePoint', 'Google Sheets', 'Cross-Browser & Responsive QA Tools'],
    gallery: [
      { title: 'Regional product hero (Japan)', caption: 'Localized Japanese product page hero section authored and verified for regional typography and responsive layout.', image: 'assets/juniper-networks-projects/juniper-networks-product-hero.png' },
      { title: 'Product listings · Experience Fragment', caption: 'Modular product listings section structured using reusable AEM Experience Fragments for consistent global deployment.', image: 'assets/juniper-networks-projects/juniper-networks-product-experience-fragment.png' },
      { title: 'Customer story & Marvis AI · Content Fragments', caption: 'Structured customer story and Marvis AI showcase powered by AEM Content Fragments.', image: 'assets/juniper-networks-projects/juniper-networks-product-content-fragments.png' },
      { title: 'Networking solutions · Experience Fragment', caption: 'Enterprise networking solutions block assembled with reusable Experience Fragments across desktop and mobile breakpoints.', image: 'assets/juniper-networks-projects/juniper-networks-product-experience-fragment-2.png' }
    ]
  }
};

const modal = document.querySelector('#project-modal');
const modalTitle = document.querySelector('#modal-title');
const modalNumber = document.querySelector('#modal-number');
const modalMeta = document.querySelector('#modal-meta');
const modalPanel = document.querySelector('#modal-panel');
const tabs = [...document.querySelectorAll('.modal-tab')];
const gallery = document.querySelector('#modal-gallery');
const galleryCount = document.querySelector('#gallery-count');
const galleryCaption = document.querySelector('#gallery-caption');
const galleryDots = document.querySelector('#gallery-dots');
const lightbox = document.querySelector('#image-lightbox');
let activeProject = null;
let activeSlide = 0;
let lastFocused = null;

function renderTab(tab) {
  if (!activeProject) return;
  tabs.forEach(button => {
    const selected = button.dataset.tab === tab;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  if (tab === 'overview') modalPanel.innerHTML = `<p>${activeProject.overview}</p>`;
  else modalPanel.innerHTML = `<ul>${activeProject[tab].map(item => `<li>${item}</li>`).join('')}</ul>`;
}

function renderSlide() {
  if (!activeProject) return;
  const slide = activeProject.gallery[activeSlide];
  const image = gallery.querySelector('.gallery-real-image');
  galleryCount.textContent = `${activeSlide + 1} / ${activeProject.gallery.length}`;
  image.src = slide.image;
  image.alt = slide.title;
  galleryCaption.textContent = slide.caption;
  galleryDots.innerHTML = '';
  activeProject.gallery.forEach((item, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show image ${index + 1}: ${item.title}`);
    dot.setAttribute('aria-current', String(index === activeSlide));
    dot.addEventListener('click', () => { activeSlide = index; renderSlide(); });
    galleryDots.append(dot);
  });
}

function openProject(key) {
  activeProject = projects[key];
  activeSlide = 0;
  lastFocused = document.activeElement;
  modalNumber.textContent = activeProject.number;
  modalTitle.textContent = activeProject.title;
  modalMeta.textContent = activeProject.meta;
  renderTab('overview');
  renderSlide();
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function closeProject() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll('.project-trigger').forEach(card => card.addEventListener('click', () => openProject(card.dataset.project)));
tabs.forEach(tab => tab.addEventListener('click', () => renderTab(tab.dataset.tab)));
modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProject));
modal.querySelector('.gallery-prev').addEventListener('click', () => { activeSlide = (activeSlide + activeProject.gallery.length - 1) % activeProject.gallery.length; renderSlide(); });
modal.querySelector('.gallery-next').addEventListener('click', () => { activeSlide = (activeSlide + 1) % activeProject.gallery.length; renderSlide(); });
gallery.querySelector('.gallery-image-button').addEventListener('click', openLightbox);

const lightboxPrev = document.createElement('button');
lightboxPrev.type = 'button';
lightboxPrev.className = 'lightbox-nav lightbox-prev';
lightboxPrev.setAttribute('aria-label', 'Previous enlarged image');
lightboxPrev.innerHTML = '&#8249;';

const lightboxNext = document.createElement('button');
lightboxNext.type = 'button';
lightboxNext.className = 'lightbox-nav lightbox-next';
lightboxNext.setAttribute('aria-label', 'Next enlarged image');
lightboxNext.innerHTML = '&#8250;';

if (lightbox) lightbox.append(lightboxPrev, lightboxNext);

function updateLightboxSlide() {
  if (!activeProject) return;
  const slide = activeProject.gallery[activeSlide];
  const image = lightbox.querySelector('.lightbox-real-image');
  image.src = slide.image;
  image.alt = slide.title;
  lightbox.querySelector('.lightbox-caption').textContent = `${activeSlide + 1} / ${activeProject.gallery.length} — ${slide.caption}`;
  renderSlide();
}

function openLightbox() {
  updateLightboxSlide();
  lightbox.hidden = false;
  lightbox.querySelector('.lightbox-close').focus();
}

lightboxPrev.addEventListener('click', () => { activeSlide = (activeSlide + activeProject.gallery.length - 1) % activeProject.gallery.length; updateLightboxSlide(); });
lightboxNext.addEventListener('click', () => { activeSlide = (activeSlide + 1) % activeProject.gallery.length; updateLightboxSlide(); });
lightbox.querySelector('.lightbox-close').addEventListener('click', () => { lightbox.hidden = true; modal.querySelector('.gallery-image-button').focus(); });
lightbox.addEventListener('click', event => { if (event.target === lightbox) { lightbox.hidden = true; modal.querySelector('.gallery-image-button').focus(); } });
document.addEventListener('keydown', event => {
if (!lightbox.hidden) {
if (event.key === 'ArrowLeft') { activeSlide = (activeSlide + activeProject.gallery.length - 1) % activeProject.gallery.length; updateLightboxSlide(); }
else if (event.key === 'ArrowRight') { activeSlide = (activeSlide + 1) % activeProject.gallery.length; updateLightboxSlide(); }
else if (event.key === 'Escape') { lightbox.hidden = true; modal.querySelector('.gallery-image-button').focus(); }
} else if (event.key === 'Escape' && modal && !modal.hidden) closeProject();
});
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = '2026';
const backTopButton = document.querySelector('.back-top-button');
if (backTopButton) backTopButton.addEventListener('click', event => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
document.querySelectorAll('.brand-home-link').forEach(brandLink => {
brandLink.addEventListener('click', event => {
event.preventDefault();
window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
if (window.history && window.history.replaceState) window.history.replaceState(null, '', '#top');
});
});