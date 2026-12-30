// Folder the site is served from: "/" on zanfocus.org, "/repository-name/" on a GitHub test address.
const siteBase = new URL('..', document.currentScript.src).pathname;

// Show the clean address when a page is opened as /index, /index.html or /page.html.
const tidyPath = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
if (tidyPath !== location.pathname) history.replaceState(null, '', tidyPath + location.search + location.hash);

const button = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');

button?.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  button?.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('#year').forEach((year) => {
  year.textContent = new Date().getFullYear();
});

['assets/social.css', 'assets/premium.css', 'assets/phase4.css'].forEach((href) => {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = href;
  document.head.appendChild(stylesheet);
});

document.querySelectorAll('footer .footer-brand').forEach((brand) => {
  if (brand.parentElement.querySelector('.footer-socials')) return;
  brand.insertAdjacentHTML('afterend', '<div class="footer-socials"><a class="social-link instagram" href="https://www.instagram.com/zanzibarfocusorg/" target="_blank" rel="noopener" aria-label="ZFO on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11.5 1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg></a><a class="social-link facebook" href="https://www.facebook.com/profile.php?id=61593967241825" target="_blank" rel="noopener" aria-label="ZFO on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4.2c-.5-.1-2.2-.2-4.1-.2C9 4 6.3 6.4 6.3 10.8V14H2v4.3h4.3V24h5.2v-5.7h4.1L16.3 14h-4.8v-2.8C11.5 9.9 11.9 8 14 8Z" transform="translate(3 -2)"/></svg></a></div>');
});

const googleProfileUrl = 'https://maps.app.goo.gl/Vhq57KfgpYbcH59o8';
const googleIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7.5 7.5 0 0 0-7.5 7.5c0 5.5 7.5 12.5 7.5 12.5s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 10.2a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z"/></svg>';

document.querySelectorAll('.social-links').forEach((links) => {
  if (links.querySelector('.google-profile')) return;
  const label = document.documentElement.lang === 'sw' ? 'Google' : 'Google Profile';
  links.insertAdjacentHTML('beforeend', `<a class="social-link google-profile" href="${googleProfileUrl}" target="_blank" rel="noopener" aria-label="View ZFO on Google Maps">${googleIcon}<span>${label}</span></a>`);
});

document.querySelectorAll('.footer-socials').forEach((links) => {
  if (links.querySelector('.google-profile')) return;
  links.insertAdjacentHTML('beforeend', `<a class="social-link google-profile" href="${googleProfileUrl}" target="_blank" rel="noopener" aria-label="ZFO on Google Maps">${googleIcon}</a>`);
});

document.querySelectorAll('footer .footer-links').forEach((links) => {
  if (links.querySelector('[data-accountability-link]')) return;
  const swahili = document.documentElement.lang === 'sw';
  links.insertAdjacentHTML('afterbegin', `<a data-accountability-link href="${swahili ? 'sw-accountability' : 'accountability'}">${swahili ? 'Uwajibikaji' : 'Accountability'}</a><a href="${swahili ? 'sw-impact' : 'impact'}">${swahili ? 'Matokeo' : 'Impact'}</a>`);
});

document.querySelectorAll('.partner-line').forEach((line) => {
  if (line.dataset.partnersExpanded === 'true') return;
  const swahili = document.documentElement.lang === 'sw';
  const ministry = swahili ? 'Wizara ya Elimu na Mafunzo ya Amali' : 'Ministry of Education and Vocational Training';
  const shijuwaza = swahili ? 'SHIJUWAZA · Shirikisho la Jumuiya za Watu wenye Ulemavu Zanzibar' : 'SHIJUWAZA · Federation of Organizations of Persons with Disabilities';
  const anchor = line.querySelector('strong');
  anchor?.insertAdjacentHTML('afterend', `<strong>${ministry}</strong><strong>${shijuwaza}</strong>`);
  line.dataset.partnersExpanded = 'true';
});

document.querySelectorAll('.resource-list').forEach((list) => {
  if (list.querySelector('[data-public-commitments]')) return;
  const swahili = document.documentElement.lang === 'sw';
  list.insertAdjacentHTML('beforeend', `<a data-public-commitments href="${swahili ? 'sw-accountability' : 'accountability'}"><span class="doc-icon">WEB</span><span><strong>${swahili ? 'Ahadi za Uwajibikaji wa Umma' : 'Public Accountability Commitments'}</strong><small>${swahili ? 'Faragha, ulinzi, malalamiko, ujumuishi na uadilifu' : 'Privacy, safeguarding, complaints, inclusion and integrity'}</small></span><b>${swahili ? 'Soma →' : 'Read →'}</b></a><a href="${swahili ? 'sw-impact' : 'impact'}"><span class="doc-icon">WEB</span><span><strong>${swahili ? 'Matokeo na Hatua Muhimu' : 'Impact and Milestones'}</strong><small>${swahili ? 'Maendeleo yaliyothibitishwa na mfumo wa taarifa za matokeo' : 'Verified progress and the results-reporting framework'}</small></span><b>${swahili ? 'Soma →' : 'Read →'}</b></a>`);
});

document.querySelectorAll('.timeline').forEach((timeline) => {
  if (!location.pathname.includes('engagements') || timeline.dataset.partnersExpanded === 'true') return;
  const swahili = document.documentElement.lang === 'sw';
  const additions = swahili
    ? '<article><time>Sasa</time><div><span class="status-pill engagement">Ushirikiano wa taasisi</span><h3>Wizara ya Elimu na Mafunzo ya Amali</h3><p>ZFO inashirikiana na Wizara katika maeneo yanayohusiana na elimu, ujuzi na maendeleo jumuishi ya jamii.</p><small>Ushirikiano wa elimu na kujenga uwezo</small></div></article><article><time>Sasa</time><div><span class="status-pill engagement">Ushirikiano wa ujumuishaji</span><h3>SHIJUWAZA</h3><p>SHIJUWAZA ni shirikisho la jumuiya za watu wenye ulemavu linaloendeleza haki, uwezeshaji na ushiriki sawa wa watu wenye ulemavu Zanzibar.</p><small>Haki, uwezeshaji na ushiriki wa watu wenye ulemavu</small></div></article>'
    : '<article><time>Current</time><div><span class="status-pill engagement">Institutional partnership</span><h3>Ministry of Education and Vocational Training</h3><p>ZFO engages with the Ministry in areas connected to education, skills and inclusive community development.</p><small>Education and capacity-building partnership</small></div></article><article><time>Current</time><div><span class="status-pill engagement">Inclusion partnership</span><h3>SHIJUWAZA</h3><p>SHIJUWAZA is a federation of organizations of persons with disabilities working to promote rights, empowerment and equal participation for persons with disabilities in Zanzibar.</p><small>Disability rights, empowerment and participation</small></div></article>';
  const principalPartner = timeline.querySelector('article:not(#zrcp-december-2026)');
  principalPartner?.insertAdjacentHTML('afterend', additions);
  timeline.dataset.partnersExpanded = 'true';
});

document.querySelectorAll('a[href^="tel:+255779454456"]').forEach((link) => {
  link.href = 'tel:+255779454546';
  const number = link.querySelector('strong');
  if (number) number.textContent = '+255 779 454 546';
});

document.querySelectorAll('a[href*="wa.me/255779454456"]').forEach((link) => {
  link.href = link.href.replace('255779454456', '255779454546');
});

document.querySelector('.mission-band')?.setAttribute('id', 'vision-mission');

const currentPage = location.pathname.split('/').pop() || 'index';
const isHomePage = currentPage === 'index' || currentPage === 'sw' || currentPage === 'sw';

if (isHomePage) {
  document.querySelectorAll('.intro, .mission-band, .leadership, .resources').forEach((section) => section.remove());
  document.querySelectorAll('#site-nav a[href="#resources"]').forEach((link) => {
    link.href = document.documentElement.lang === 'sw' ? 'sw-governance#resources' : 'governance#resources';
  });
}

document.querySelectorAll('#site-nav').forEach((siteNav) => {
  if (siteNav.querySelector('.nav-dropdown')) return;
  const swahili = document.documentElement.lang === 'sw';
  const homeHref = swahili ? 'sw' : './';
  const labels = swahili
    ? { home: 'Mwanzo', about: 'Kuhusu Sisi', who: 'Sisi ni Nani', vision: 'Dira, Dhima na Maadili', governance: 'Utawala', legal: 'Usajili wa Kisheria', team: 'Timu Yetu' }
    : { home: 'Home', about: 'About Us', who: 'Who We Are', vision: 'Vision, Mission & Values', governance: 'Governance', legal: 'Legal Registration', team: 'Our Team' };

  [...siteNav.querySelectorAll(':scope > a')].forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href === '#about' || (!link.classList.contains('lang-link') && href.endsWith('governance'))) link.remove();
  });

  let homeLink = [...siteNav.querySelectorAll(':scope > a')].find((link) => {
    const href = link.getAttribute('href') || '';
    return !link.classList.contains('lang-link') && (href === './' || href === 'sw');
  });
  if (!homeLink) {
    siteNav.insertAdjacentHTML('afterbegin', `<a href="${homeHref}">${labels.home}</a>`);
    homeLink = siteNav.querySelector(':scope > a');
  } else {
    homeLink.textContent = labels.home;
  }

  const aboutHref = swahili ? 'sw-about' : 'about';
  const dropdown = `<details class="nav-dropdown"><summary>${labels.about}<span aria-hidden="true">⌄</span></summary><div><a href="${aboutHref}#who">${labels.who}</a><a href="${aboutHref}#vision-mission">${labels.vision}</a><a href="${swahili ? 'sw-governance' : 'governance'}">${labels.governance}</a><a href="${aboutHref}#legal">${labels.legal}</a><a href="${aboutHref}#team">${labels.team}</a></div></details>`;
  homeLink.insertAdjacentHTML('afterend', dropdown);

  const contactLink = [...siteNav.querySelectorAll(':scope > a')].find((link) => (link.getAttribute('href') || '').includes('#contact'));
  const hasResources = [...siteNav.querySelectorAll(':scope > a')].some((link) => (link.getAttribute('href') || '').includes('#resources'));
  if (!hasResources && contactLink) {
    contactLink.insertAdjacentHTML('beforebegin', `<a href="${swahili ? 'sw-governance' : 'governance'}#resources">${swahili ? 'Nyaraka' : 'Resources'}</a>`);
  }
  const hasUpdates = [...siteNav.querySelectorAll(':scope > a')].some((link) => (link.getAttribute('href') || '').includes('updates'));
  if (!hasUpdates && contactLink) contactLink.insertAdjacentHTML('beforebegin', `<a href="updates">${swahili ? 'Habari' : 'News & Updates'}</a>`);

  siteNav.querySelectorAll('.nav-dropdown a').forEach((link) => link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    button?.setAttribute('aria-expanded', 'false');
  }));
});

document.addEventListener('click', (event) => {
  document.querySelectorAll('.nav-dropdown[open]').forEach((dropdown) => {
    if (!dropdown.contains(event.target)) dropdown.removeAttribute('open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  document.querySelectorAll('.nav-dropdown[open]').forEach((dropdown) => dropdown.removeAttribute('open'));
});

document.querySelectorAll('.timeline article').forEach((article) => {
  const heading = article.querySelector('h3');
  if (!heading || !heading.textContent.includes('V. Clean')) return;
  const swahili = document.documentElement.lang === 'sw';
  const status = article.querySelector('.status-pill');
  const description = article.querySelector('p');
  const note = article.querySelector('small');
  if (status) {
    status.className = 'status-pill engagement';
    status.textContent = swahili ? 'Mazungumzo ya wadau yamefanyika' : 'Stakeholder discussion held';
  }
  if (description) description.textContent = swahili
    ? 'ZFO ilikutana na V. Clean kujadili ushiriki wa MSME na fursa za huduma katika masoko rasmi yanayosimamiwa Zanzibar. Awamu ya majaribio inayopendekezwa itahusisha masoko yote manne rasmi yanayosimamiwa na V. Clean, yakiwemo North B na Chake Chake, Pemba. Uratibu zaidi wa kitaalamu utaainisha majukumu ya utekelezaji na biashara zitakazoshiriki.'
    : 'ZFO met with V. Clean to discuss MSME participation and service opportunities across Zanzibar’s officially managed markets. The proposed pilot will cover all four official markets managed by V. Clean, including North B and Chake Chake, Pemba. Further technical coordination will define implementation roles and participating enterprises.';
  if (note) note.textContent = swahili
    ? 'Awamu ya majaribio ya masoko manne inapendekezwa; maandalizi ya utekelezaji yanaendelezwa'
    : 'Proposed four-market pilot; implementation arrangements under development';
});

const sitePath = `/${location.pathname.slice(siteBase.length)}`;
const cleanPath = sitePath === '/' ? '/' : sitePath.replace(/\/$/, '');
const englishPath = cleanPath.startsWith('/sw-') ? cleanPath.replace('/sw-', '/') : cleanPath === '/sw' ? '/' : cleanPath;
const swahiliPath = cleanPath === '/' ? '/sw' : cleanPath.startsWith('/sw') ? cleanPath : `/sw-${cleanPath.slice(1)}`;
const canonical = `https://zanfocus.org${cleanPath}`;
const addHeadLink = (rel, href, hreflang) => {
  const link = document.createElement('link');
  link.rel = rel;
  link.href = href;
  if (hreflang) link.hreflang = hreflang;
  document.head.appendChild(link);
};

addHeadLink('canonical', canonical);
addHeadLink('alternate', `https://zanfocus.org${englishPath}`, 'en');
addHeadLink('alternate', `https://zanfocus.org${swahiliPath}`, 'sw');
addHeadLink('alternate', `https://zanfocus.org${englishPath}`, 'x-default');

const favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/svg+xml';
favicon.href = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"%3E%3Crect width="64" height="64" rx="12" fill="%23063d31"/%3E%3Cpath d="M13 17h38v8L25 47h26v8H13v-8l26-22H13z" fill="%2383e2bd"/%3E%3C/svg%3E';
document.head.appendChild(favicon);

const description = document.querySelector('meta[name="description"]')?.content || '';
[['og:type', 'website'], ['og:title', document.title], ['og:description', description], ['og:url', canonical]].forEach(([property, content]) => {
  const meta = document.createElement('meta');
  meta.setAttribute('property', property);
  meta.content = content;
  document.head.appendChild(meta);
});

if (cleanPath === '/') {
  const organisationData = document.createElement('script');
  organisationData.type = 'application/ld+json';
  organisationData.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: 'Zanzibar Focus Organization',
    alternateName: 'ZFO',
    url: 'https://zanfocus.org/',
    email: 'info@zanfocus.org',
    telephone: '+255779454546',
    foundingDate: '2021-09-27',
    address: { '@type': 'PostalAddress', addressLocality: 'Mlandege', addressRegion: 'Zanzibar', addressCountry: 'TZ' },
    sameAs: ['https://www.instagram.com/zanzibarfocusorg/', 'https://www.facebook.com/profile.php?id=61593967241825', googleProfileUrl]
  });
  document.head.appendChild(organisationData);
}
