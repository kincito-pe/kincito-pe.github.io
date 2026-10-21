(() => {
  'use strict';
  const root = new URL('.', document.currentScript.src);
  const data = window.siteData;
  const page = document.body.dataset.page || 'home';
  const main = document.getElementById('main');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const path = (section = 'home', id = '') => new URL((section === 'home' ? '' : section + '/') + (location.protocol === 'file:' ? 'index.html' : '') + (id ? '?entry='+encodeURIComponent(id) : ''),root).href;
  function safe(value, image = false) {
    if (!value) return '';
    try {const u=new URL(value,root);if(['https:','http:'].includes(u.protocol)||(location.protocol==='file:'&&u.protocol==='file:')||(!image&&u.protocol==='mailto:'))return u.href;}catch{/* Invalid destinations are omitted. */}
    return '';
  }
  const link = (url,label,cls='text-link') => safe(url) ? `<a class="${cls}" href="${esc(safe(url))}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>` : '';
  function formatDate(value) {
    if (!value) return 'Fecha no documentada';
    if (/^\d{4}$/.test(value)) return value;
    const monthOnly=/^\d{4}-\d{2}$/.test(value);
    return new Intl.DateTimeFormat('es-PE',{...(monthOnly?{}:{day:'numeric'}),month:monthOnly?'long':'short',year:'numeric',timeZone:'UTC'}).format(new Date(value+(monthOnly?'-01':'')+'T12:00:00Z'));
  }
  const date = i => i.date ? `<time datetime="${esc(i.date)}">${esc(formatDate(i.date))}</time>` : '<span>Fecha no documentada</span>';
  const tags = i => `<div class="topic-tags">${(i.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
  const intro = (heading, description='') => `<header class="page-intro"><h1>${heading}</h1>${description?`<p>${description}</p>`:''}</header>`;
  const section = (heading,body,destination='') => `<section class="editorial-section"><div class="section-title"><h2>${heading}</h2>${destination?`<a href="${path(destination)}" class="see-all">Ver todo ↗</a>`:''}</div>${body}</section>`;
  function evidenceImage(i) {
    return i.image&&safe(i.image,true)?`<button class="evidence-preview" data-image="${esc(safe(i.image,true))}" data-title="${esc(i.title)}" aria-label="Ampliar ${esc(i.title)}"><img src="${esc(safe(i.image,true))}" alt="${esc(i.title)}" loading="lazy" decoding="async"></button>`:'';
  }
  const tones = new Set(['teal','violet','steel','blue','slate','gold','copper']);
  function credential(i) {
    const preparing=i.status==='preparing';
    const tone=tones.has(i.accent)?i.accent:'teal';
    const action=i.document?`<button class="credential-action" data-document="${esc(i.id)}">VER CREDENCIAL ↗</button>`:i.image?`<button class="credential-action" data-image="${esc(safe(i.image,true))}" data-title="${esc(i.title)}">VER CREDENCIAL <span aria-hidden="true">↗</span></button>`:'<span class="preparing-caption">Credencial aún no disponible.</span>';
    return `<article class="credential-tile tone-${tone} ${preparing?'preparing-tile':''}" id="${esc(i.id)}">${preparing?'<span class="preparing-label">EN PREPARACIÓN</span>':''}<div class="credential-icon">${i.logo&&safe(i.logo,true)?`<img src="${esc(safe(i.logo,true))}" alt="Logo de ${esc(i.issuer==='Coursera'?'Python':i.issuer)}" loading="lazy" width="64" height="64">`:`<span class="letter-mark" aria-label="Identificador tipográfico provisional">${esc(i.mark||i.abbreviation?.slice(0,2)||'Py')}</span>`}</div><div class="credential-copy"><p class="issuer">${esc(i.issuer)}</p>${i.date?`<p class="credential-date">${date(i)}</p>`:``}<h3>${esc(i.abbreviation||i.title)}</h3><p class="credential-subtitle">${esc(i.abbreviation?i.title:i.subtitle||i.description)}</p>${preparing?'<p class="preparing-caption">Certificación todavía no obtenida.</p>':''}</div><div class="credential-bottom">${action}${true?`<button class="info-button" data-description="${esc(i.id)}" aria-expanded="false" aria-controls="description-${esc(i.id)}" aria-label="Descripción de ${esc(i.abbreviation||i.title)}">ⓘ</button><span class="credential-description" id="description-${esc(i.id)}" role="note" hidden>${esc(i.description)}</span>`:''}</div></article>`;
  }
  const credentialGallery = (items) => `<div class="credential-gallery">${items.map(credential).join('')}</div>`;
  const allCredentials = () => [...data.certifications.filter(i=>i.status==='obtained'),...data.courses,...data.certifications.filter(i=>i.status==='preparing')];
  function achievement(i) {
    const tone=tones.has(i.accent)?i.accent:'gold';
    const action=i.document?`<button class="credential-action" data-document="${esc(i.id)}">VER CREDENCIAL ↗</button>`:i.image?`<button class="credential-action" data-image="${esc(safe(i.image,true))}" data-title="${esc(i.title)}">VER CERTIFICADO ↗</button>`:i.url?link(i.url,'VER EVIDENCIA','credential-action'):`<button class="credential-action" data-detail="${esc(i.id)}">VER LOGRO ↗</button>`;
    return `<article class="credential-tile achievement-tile tone-${tone}" id="${esc(i.id)}"><div class="credential-icon">${i.logo?`<img src="${esc(safe(i.logo,true))}" alt="${esc(i.issuer)}" loading="lazy">`:`<span class="place-mark">${i.id==='pwn2play'?'2.º':'1.º'}</span>`}</div><p class="issuer">${esc(i.date?.slice(0,4)||'FECHA POR DOCUMENTAR')} · CTF</p><h3>${esc(i.title)}</h3><p class="placement">${esc(i.result)}</p><p class="credential-subtitle">${esc(i.team)}</p><p class="achievement-description">${esc(i.contribution)}</p><div class="credential-bottom">${action}<button class="info-button" data-detail="${esc(i.id)}" aria-label="Detalles de ${esc(i.title)}">ⓘ</button></div></article>`;
  }
  const achievementsGallery=()=>`<div class="credential-gallery">${data.achievements.map(achievement).join('')}</div>`;
  function project(i,compact=false) {
    const accent=i.id==='windows'?'wine':i.id==='elastic'?'green':'ice';
    return `<article class="project-story project-${accent}" id="${esc(i.id)}"><div class="project-heading">${i.logo?`<img class="project-logo" src="${esc(safe(i.logo,true))}" alt="${esc(i.id==='windows'?'Python':'CJCA · Hack The Box')}" loading="lazy">`:''}<p class="story-meta">${esc(i.issuer)} <span>·</span> ${date(i)}</p></div><h${compact?'3':'2'}><a href="${path('projects')}#${i.id}">${esc(i.title)}</a></h${compact?'3':'2'}><p>${esc(i.description)}</p>${compact?'':`<ul>${i.details.map(d=>`<li>${esc(d)}</li>`).join('')}</ul>${evidenceImage(i)}<p class="scope-note">${esc(i.scope)}</p>`}${tags(i)}<div class="story-links">${i.url?link(i.url,'Ver proyecto'):compact?`<a class="text-link" href="${path('projects')}#${i.id}">Leer el proyecto ↗</a>`:`<span class="pending-text">${i.repositoryNote?'Repositorio público pendiente de confirmar.':'Sin informe público por el momento.'}</span>`}</div></article>`;
  }
  function home() {
    const profile=data.profile;
    return intro('Kincito')+`<div class="profile-facts" aria-label="Perfil académico"><p class="facts-degree"><span class="facts-label">Estudiante de</span><strong>${esc(profile.degree)}</strong></p><p class="facts-university">${esc(profile.university)}</p><p class="facts-meta">${profile.cycle?`<span>${esc(profile.cycle)}</span><span aria-hidden="true">·</span>`:''}<span>${esc(profile.location)}</span></p></div>`+section('Certificaciones destacadas',credentialGallery([...data.certifications.filter(i=>i.status==='obtained'),data.courses[0]]),'certifications')+section('Logros CTF',achievementsGallery(),'achievements')+section('Proyectos recientes',data.projects.map(i=>project(i,true)).join(''),'projects');
  }
  function about() {
    return intro('Sobre mí')+`<div class="personal-intro about-intro"><p>Soy <strong>Joaquín Andrés Antialón Macias</strong>, estudiante de Ingeniería de Ciberseguridad en la Universidad Peruana de Ciencias Aplicadas (UPC) y cofundador de <strong>BytReach</strong>.</p><p>Me interesan la seguridad ofensiva, el pentesting y la evaluación de vulnerabilidades. Participo en competiciones CTF, con un enfoque en seguridad web, criptografía y OSINT.</p><p>Este sitio es mi espacio para compartir lo que aprendo y documentar el camino, a través de certificaciones, proyectos y resultados.</p></div>`+section('Mis certificaciones',credentialGallery(allCredentials()))+section('Aprender y compartir',`<div class="prose"><p>Desde agosto de 2026 soy cofundador y tutor de BytReach. Comparto prácticas de hacking web con un grupo variable de alrededor de seis participantes, en entornos autorizados.</p><p>Me enfoco en el análisis y la explotación de vulnerabilidades web: SQL Injection, Cross-Site Scripting (XSS), SSRF, SSTI, XXE, Command Injection y otras vulnerabilidades de aplicaciones web.</p><p>También apoyo en la resolución de máquinas y laboratorios de Hack The Box y acompaño el aprendizaje práctico en retos y ejercicios de ciberseguridad.</p></div>`)+section('Áreas de interés',`<div class="knowledge-columns"><div><h3>Seguridad ofensiva</h3><p>Seguridad web, pentesting y evaluación de vulnerabilidades en laboratorios autorizados.</p></div><div><h3>Sistemas y análisis</h3><p>Linux, Windows, redes, Python y análisis de eventos de seguridad con Elastic.</p></div></div>`)+section('Competiciones',achievementsGallery(),'achievements');
  }
  function certifications() {
    return intro('Certificaciones','Credenciales profesionales y formación continua.')+credentialGallery(allCredentials())+`<p class="fine-note">CJCA y CWES: obtenidas. CPTS: en preparación, con examen previsto para ${esc(formatDate(data.certifications.find(i=>i.id==='cpts').plannedExam))}. Las credenciales se pueden consultar en el visor, abrir en otra pestaña o descargar.</p>`;
  }
  function pressGallery(level=2) {
    return `<div class="press-gallery">${[...data.recognition].sort((a,b)=>b.date.localeCompare(a.date)).map(i=>`<article class="press-story press-${esc(i.id)}" id="${esc(i.id)}"><div class="press-top"><img src="${esc(safe(i.logo,true))}" alt="Logo de ${esc(i.issuer)}" class="press-logo" loading="lazy"><div><p class="press-source">${esc(i.issuer)}</p>${date(i)}</div></div>${i.image?`<a class="press-cover" href="${esc(safe(i.url))}" target="_blank" rel="noopener noreferrer" aria-label="Leer publicación de ${esc(i.issuer)}"><img src="${esc(safe(i.image,true))}" alt="${esc(i.title)}" loading="lazy"></a>`:''}<h${level}>${esc(i.shortTitle||i.title)}</h${level}><p>${esc(i.description)}</p>${link(i.url,'Leer publicación','text-link press-link')}</article>`).join('')}</div>`;
  }
  function recognition() {
    return intro('Reconocimientos','Publicaciones que documentan el camino.')+`<p class="prose">Las tres publicaciones corresponden al segundo puesto internacional en Pwn2Play Open CTF. Son distintas coberturas de un mismo logro.</p>`+pressGallery();
  }
  const categories={certifications:'Certificaciones',courses:'Cursos',achievements:'CTF',projects:'Proyectos',recognition:'Prensa',practices:'Prácticas'};
  function entries(){return Object.keys(categories).flatMap(type=>data[type].filter(i=>i.status!=='preparing').map(i=>({...i,type}))).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||a.title.localeCompare(b.title));}
  function archiveMark(i) {
    const src=i.logo||i.image;
    if(src)return `<img class="timeline-mark" src="${esc(safe(src,true))}" alt="${esc(i.issuer)}" loading="lazy">`;
    return `<span class="timeline-mark timeline-wordmark ${i.id==='peru21'?'press-peru21':''}" aria-label="${esc(i.issuer)}">${esc(i.id==='peru21'?'Perú21':i.id==='hack4labs'?'H4L':i.issuer)}</span>`;
  }
  function archive() {
    return intro('Trayectoria','Un registro de aprendizajes y resultados, en el tiempo.')+`<div class="category-filters" role="group" aria-label="Filtrar trayectoria"><button data-category="all" aria-pressed="true" class="selected">Todo</button>${Object.entries(categories).filter(([k])=>data[k].length).map(([k,v])=>`<button data-category="${k}" aria-pressed="false">${v}</button>`).join('')}</div><p class="archive-count" id="archive-count" role="status" aria-live="polite"></p><div id="archive-results"></div>`;
  }
  function setupArchive() {
    let category='all';
    function buttons(){document.querySelectorAll('[data-category]').forEach(b=>{const selected=b.dataset.category===category;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});}
    function update(){
      const list=entries().filter(i=>category==='all'||i.type===category);
      document.getElementById('archive-count').textContent=`${list.length} ${list.length===1?'entrada':'entradas'}`;
      const years=new Map();for(const i of list){const year=i.date?.slice(0,4)||'Sin fecha documentada';if(!years.has(year))years.set(year,[]);years.get(year).push(i);}
      document.getElementById('archive-results').innerHTML=list.length?[...years].map(([year,items])=>`<section class="chronology"><h2>${esc(year)}</h2><ol>${items.map(i=>`<li>${archiveMark(i)}<span class="chronology-date">${i.date?date(i):'—'}</span><div><a href="${path(i.type==='courses'?'certifications':i.type==='practices'?'projects':i.type)}#${esc(i.id)}">${esc(i.abbreviation||i.title)}</a><span class="chronology-type">${categories[i.type]}</span>${i.type==='practices'?`<p class="timeline-summary">${esc(i.description)}</p>`:``}</div></li>`).join('')}</ol></section>`).join(''):'<div class="search-empty"><h2>Sin resultados</h2><p>No hay entradas en esta categoría.</p></div>';
    }
    document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;buttons();update();}));update();
  }
  const pages={home,about,certifications,recognition,achievements:()=>intro('Logros CTF','Resultados en equipo. Retos que dejan aprendizaje.')+achievementsGallery()+`<p class="fine-note">Hack4Labs: primer puesto únicamente en la primera fase, no en la clasificación final de la competencia.</p>`+section('Reconocimientos y prensa',pressGallery(3),'recognition'),projects:()=>intro('Proyectos','Investigación académica y práctica de laboratorio.')+data.projects.map(i=>project(i)).join('')+section('Práctica CJCA',data.practices.map(i=>project(i)).join('')),archive,};
  main.innerHTML=(pages[page]||home)();
  const avatar=document.getElementById('profile-avatar');if(data.profile.avatar&&safe(data.profile.avatar,true))avatar.src=safe(data.profile.avatar,true);
  document.getElementById('profile-quote').textContent=data.profile.quote;
  document.querySelectorAll('[data-social]').forEach(a=>{a.href=a.dataset.social==='email'?'mailto:'+data.profile.email:data.profile[a.dataset.social];});
  if(page==='archive')setupArchive();
  const modal=document.getElementById('lightbox');let previousFocus;
  function show(heading,html){previousFocus=document.activeElement;document.getElementById('modal-title').textContent=heading;document.getElementById('modal-content').innerHTML=html;wireImages(modal);modal.showModal();document.body.classList.add('viewer-open');}
  function showImage(src,heading){if(!safe(src,true))return;show(heading,`<p class="image-loading" role="status">Cargando documento…</p><img class="full-document" src="${esc(safe(src,true))}" alt="${esc(heading)}">${link(src,'Abrir imagen completa')}`);}
  function setDescription(button,open){
    button.setAttribute('aria-expanded',String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden=!open;
  }
  document.querySelectorAll('[data-description]').forEach(button=>{
    button.addEventListener('mouseenter',()=>setDescription(button,true));
    button.closest('.credential-bottom').addEventListener('mouseleave',()=>{if(document.activeElement!==button)setDescription(button,false);});
    button.addEventListener('focus',()=>setDescription(button,true));
    button.addEventListener('blur',()=>setDescription(button,false));
    button.addEventListener('click',()=>setDescription(button,true));
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('[data-description]').forEach(b=>setDescription(b,false));});
  document.getElementById('close-modal').addEventListener('click',()=>modal.close());
  modal.addEventListener('close',()=>{document.body.classList.remove('viewer-open');previousFocus?.focus();});
  modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
  document.addEventListener('click',async e=>{
    const documentButton=e.target.closest('[data-document]');
    if(documentButton){
      const i=[...data.certifications,...data.courses].find(i=>i.id===documentButton.dataset.document);
      const src=safe(i?.document,true);if(!src)return;
      show(i.abbreviation||i.title,`<p class="viewer-issuer">${esc(i.issuer)} · ${esc(formatDate(i.date))}</p><div class="document-actions">${link(src,'Abrir PDF')}<a class="text-link" href="${esc(src)}" download>Descargar ↓</a></div><p class="pdf-help">Si la vista previa no aparece, usa «Abrir PDF» o «Descargar».</p><object class="pdf-document" data="${esc(src)}" type="application/pdf" aria-label="${esc(i.title)}"><p>Vista previa no disponible. ${link(src,'Abrir PDF')}</p></object>`);
    }
    if(!e.target.closest('[data-description]'))document.querySelectorAll('[data-description]').forEach(b=>setDescription(b,false));
    const image=e.target.closest('[data-image]');if(image)showImage(image.dataset.image,image.dataset.title);
    const details=e.target.closest('[data-detail]');if(details){const i=[...data.certifications,...data.courses,...data.achievements].find(i=>i.id===details.dataset.detail);if(!i)return;show(i.abbreviation?`${i.abbreviation} · ${i.title}`:i.title,`<p class="viewer-issuer">${esc(i.issuer)}</p>${i.status?`<p class="viewer-status">${i.status==='preparing'?'En preparación · No obtenida':'Obtenida'}</p>`:''}${i.result?`<p class="viewer-result">${esc(i.result)}</p>`:''}<p>${esc(i.description)}</p>${i.contribution?`<p>${esc(i.contribution)}</p>`:''}${i.team?`<p>${esc(i.team)}</p>`:''}${i.code?`<p class="credential-code">Código: <code>${esc(i.code)}</code></p>`:''}${i.date?`<p>${date(i)}</p>`:''}${i.plannedExam?`<p>Examen previsto: ${esc(formatDate(i.plannedExam))}</p>`:''}${i.image?`<p class="image-loading" role="status">Cargando documento…</p><img class="full-document" src="${esc(safe(i.image,true))}" alt="${esc(i.title)}">${link(i.image,'Abrir imagen completa')}`:`<div class="missing-document"><p>${i.status==='preparing'?'La certificación está en preparación; no se presenta como obtenida.':'El documento visual todavía no se ha incorporado al archivo.'}</p></div>`}${i.status!=='preparing'?link(i.url,'Consultar evidencia'):''}`);}
    const copy=e.target.closest('[data-copy-code]');if(copy){const block=copy.closest('.code-block').querySelector('code');try{await navigator.clipboard.writeText(block.textContent);copy.textContent='Copiado';}catch{const range=document.createRange();range.selectNodeContents(block);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);copy.textContent='Código seleccionado';}setTimeout(()=>copy.textContent='Copiar código',2500);}
  });
  function wireImages(scope){scope.querySelectorAll('img').forEach(img=>{const loaded=()=>scope.querySelector('.image-loading')?.remove();img.addEventListener('load',loaded,{once:true});img.addEventListener('error',()=>{loaded();const fallback=document.createElement('p');fallback.className='image-error';fallback.textContent='El documento no está disponible en este momento.';(img.closest('.evidence-preview,.article-image')||img).replaceWith(fallback);},{once:true});if(img.complete&&img.naturalWidth)loaded();});}
  const menu=document.getElementById('menu-toggle'),navigation=document.getElementById('site-nav');
  function closeMenu(){menu.setAttribute('aria-expanded','false');navigation.classList.remove('open');}
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.profile-sidebar'))closeMenu();});
  navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  wireImages(main);
  if(location.hash)requestAnimationFrame(()=>{try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();}catch{/* Ignore malformed fragment. */}});
})();
