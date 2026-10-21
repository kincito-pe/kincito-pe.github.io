# Rebuild the static page shells after changing navigation or page metadata.
$ErrorActionPreference = 'Stop'
$siteRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$pages = @(
  @{Slug='home';Label='Inicio';Title='Kincito · Ciberseguridad';Description='Portafolio personal de Joaquín Antialón: certificaciones, competiciones CTF, proyectos y aprendizaje en ciberseguridad.'},
  @{Slug='certifications';Label='Certificaciones';Title='Certificaciones | Kincito';Description='HTB CJCA y CWES, CPTS en preparación y cursos de Python. Credenciales y formación de Joaquín Antialón.'},
  @{Slug='achievements';Label='Logros CTF';Title='Logros CTF | Kincito';Description='Resultados documentados en Pwn2Play Open CTF y la primera fase de Hack4Labs CTF.'},
  @{Slug='projects';Label='Proyectos';Title='Proyectos | Kincito';Description='Investigación académica con Python y Windows y prácticas de análisis de eventos con Elastic.'},
  @{Slug='archive';Label='Trayectoria';Title='Trayectoria | Kincito';Description='Historial de certificaciones, proyectos, competiciones y publicaciones de Joaquín Antialón.'},
  @{Slug='about';Label='Sobre mí';Title='Sobre mí | Kincito';Description='Joaquín Andrés Antialón Macias, estudiante de Ingeniería de Ciberseguridad en UPC y cofundador de BytReach.'},
  @{Slug='recognition';Label='Reconocimientos';Title='Reconocimientos | Kincito';Description='Publicaciones de UPC, Perú21 y Agencia Andina sobre el segundo puesto internacional en Pwn2Play Open CTF.'}
)
foreach ($p in $pages) {
  $prefix = if ($p.Slug -eq 'home') { '' } else { '../' }
  $nav = ''
  foreach ($item in $pages | Where-Object {$_.Slug -ne 'recognition'}) {
    $dest = $prefix + $(if ($item.Slug -eq 'home') {'index.html'} else {$item.Slug+'/index.html'})
    $current = if ($item.Slug -eq $p.Slug) {' aria-current="page"'} else {''}
    $nav += '<a href="'+$dest+'"'+$current+'>'+$item.Label+'<span aria-hidden="true">·</span></a>'
  }
  $canonical='https://kincito-pe.github.io/'+$(if($p.Slug -ne 'home'){$p.Slug+'/'})
  $html=@"
<!doctype html>
<html lang="es"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>$($p.Title)</title>
<meta name="description" content="$($p.Description)">
<meta name="theme-color" content="#181818">
<meta property="og:title" content="$($p.Title)">
<meta property="og:description" content="$($p.Description)">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_PE">
<meta property="og:url" content="$canonical">
<meta property="og:image" content="https://kincito-pe.github.io/assets/social.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kincito — Ciberseguridad, certificaciones y CTF">
<link rel="canonical" href="$canonical">
<link rel="icon" href="${prefix}imagenes/logo.jpeg" type="image/jpeg">
<link rel="stylesheet" href="${prefix}assets/fonts/fonts.css">
<link rel="stylesheet" href="${prefix}style.css">
<script src="${prefix}data.js" defer></script><script src="${prefix}app.js" defer></script>
</head>
<body data-page="$($p.Slug)">
<a class="skip-link" href="#main">Saltar al contenido</a>
<aside class="profile-sidebar" aria-label="Perfil y navegación">
<div class="sidebar-inner">
<div class="mobile-heading"><a class="profile-link" href="${prefix}index.html"><img id="profile-avatar" class="avatar" src="${prefix}imagenes/logo.jpeg" width="150" height="150" alt="Logo personal de Kincito"><span class="alias">Kincito</span></a><button class="menu-button" id="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menú <span aria-hidden="true">≡</span></button></div>
<p class="profile-quote" id="profile-quote">CTF player · Hacker ético</p>
<div class="profile-socials">
<a data-social="github" href="https://github.com/kincito-pe" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><svg class="social-brand" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.51-1.29-1.25-1.63-1.25-1.63-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.49-.28-5.1-1.25-5.1-5.54 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.75 10.75 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.71.78 1.15 1.78 1.15 3 0 4.3-2.61 5.26-5.11 5.54.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg></a>
<a data-social="linkedin" href="https://www.linkedin.com/in/joaquin-andres-antialon-macias-ab9393364/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><svg class="social-brand" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.53 2.79-1.53 2.98 0 3.58 1.96 3.58 4.51v5.27Z"/></svg></a>
<a data-social="email" href="mailto:kin357987@gmail.com" aria-label="Enviar correo" title="Correo"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>
</div>
<nav class="profile-nav" id="site-nav" aria-label="Principal">$nav</nav>
</div>
</aside>
<div class="reading-pane"><main id="main" tabindex="-1"><h1>$($p.Label)</h1><p>$($p.Description)</p><noscript>Activa JavaScript para explorar el archivo. Puedes usar los enlaces de navegación y contacto.</noscript></main>
<footer class="site-footer"><p>2026 Kincito — Joaquín Antialón</p></footer></div>
<dialog class="document-viewer" id="lightbox" aria-labelledby="modal-title"><div class="viewer-heading"><h2 id="modal-title">Credencial</h2><button id="close-modal" aria-label="Cerrar visualizador">Cerrar <span aria-hidden="true">×</span></button></div><div id="modal-content"></div></dialog>
</body></html>
"@
  $folder=if($p.Slug -eq 'home'){$siteRoot}else{Join-Path $siteRoot $p.Slug}
  New-Item -ItemType Directory -Force -Path $folder|Out-Null
  Set-Content -Encoding utf8 -LiteralPath (Join-Path $folder 'index.html') -Value $html
}
Write-Output 'Se generaron las siete páginas estáticas.'
