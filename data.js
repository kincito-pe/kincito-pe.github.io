/* Fuente única del contenido. Fechas ISO solo cuando están documentadas.
   Las rutas de imágenes son relativas a la raíz del sitio. */
window.siteData = {
  profile: {
    name: 'Joaquín Andrés Antialón Macias',
    avatar: 'imagenes/logo.jpeg',
    quote: 'CTF player · Hacker ético',
    degree: 'Ingeniería de Ciberseguridad',
    university: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
    cycle: '', // Completa este campo cuando quieras mostrar tu ciclo actual.
    location: 'Lima, Perú',
    github: 'https://github.com/kincito-pe',
    linkedin: 'https://www.linkedin.com/in/joaquin-andres-antialon-macias-ab9393364/',
    email: 'kin357987@gmail.com'
  },
  certifications: [
    {
      id: 'cjca', title: 'Certified Junior Cybersecurity Associate', abbreviation: 'CJCA', accent: 'teal', mark: 'CJ',
      issuer: 'Hack The Box', code: '93159F1D1D', status: 'obtained', date: '2026-05-25',
      document: 'imagenes/htb_cjca_joaquin_andres_antialon_macias.pdf', image: '', logo: 'assets/logos/cjca.png', url: '',
      description: 'Certificación de Hack The Box orientada a fundamentos de ciberseguridad, análisis de vulnerabilidades, redes, sistemas y defensa básica.',
      tags: ['Offensive Security', 'Defensive Security']
    },
    {
      id: 'cwes', title: 'Certified Web Exploitation Specialist', abbreviation: 'CWES', accent: 'violet', mark: 'CW',
      issuer: 'Hack The Box', code: '1E16224858', status: 'obtained', date: '2026-06-17',
      document: 'imagenes/htb_cwes_joaquin_andres_antialon_macias.pdf', image: '', logo: 'assets/logos/cwes.png', url: '',
      description: 'Certificación de Hack The Box centrada en explotación web, análisis de aplicaciones, autenticación, autorización y vulnerabilidades comunes en entornos web.',
      tags: ['Web Security', 'AppSec']
    },
    {
      id: 'cpts', title: 'Certified Penetration Testing Specialist', abbreviation: 'CPTS', accent: 'steel', mark: 'CP',
      issuer: 'Hack The Box', status: 'preparing', date: '', plannedExam: '2026-11',
      image: '', logo: '', url: '', description: 'Ruta avanzada de Hack The Box enfocada en pentesting de infraestructura y sistemas. Actualmente en preparación.',
      tags: ['Pentesting']
    }
  ],
  courses: [
    {id:'python-data-structures', title:'Python Data Structures', issuer:'Coursera', subtitle:'Estructuras de datos en Python', accent:'blue', logo:'assets/logos/python-symbol.svg', document:'imagenes/Coursera 1OE72MNEPDQN.pdf', date:'2024-10-27', image:'', url:'', description:'Curso orientado a estructuras de datos básicas en Python, incluyendo colecciones, manipulación y fundamentos de programación.'},
    {id:'programming-for-everybody', title:'Programming for Everybody', issuer:'Coursera', subtitle:'Getting Started with Python', accent:'slate', logo:'assets/logos/python-symbol.svg', document:'imagenes/Coursera I0AD7YL688U4.pdf', date:'2024-09-10', image:'', url:'', description:'Curso introductorio de Python enfocado en lógica de programación y conceptos esenciales para empezar a desarrollar.'}
  ],
  // Se preservan sin asociarlos a un curso hasta confirmar su correspondencia.
  legacyCourseLinks: [
    'https://coursera.org/share/15bc0f63207331c399aaa3c0cc084419',
    'https://coursera.org/share/6b923e372af1f9c1df90f90f4e01c7ec'
  ],
  achievements: [
    {
      id: 'pwn2play', logo: 'imagenes/dmuhackers.png', accent: 'gold', mark: '02', title: 'Pwn2Play Open CTF', issuer: 'DMU Hackers · De Montfort University',
      date: '2026-05-30', dateSource: 'https://noticias.upc.edu.pe/2026/06/11/ciberseguridad-upc-ctf-mundial/',
      result: '2.º puesto internacional', team: 'RootHunters · 4 participantes',
      description: 'Segundo puesto internacional en la competición organizada por DMU Hackers. Un resultado de equipo, construido resolviendo desafíos en un entorno competitivo.',
      contribution: 'Mi contribución se centró en seguridad web, criptografía y OSINT.',
      image: 'imagenes/Certificate (5).png', url: 'https://noticias.upc.edu.pe/2026/06/11/ciberseguridad-upc-ctf-mundial/', tags: ['Web Security', 'Criptografía', 'OSINT']
    },
    {
      id: 'hack4labs', logo: 'imagenes/hack4labs.jpg', accent: 'copper', mark: '01', title: 'Hack4Labs CTF', issuer: 'Capture The Flag', date: '2026-08',
      result: '1.er puesto · primera fase', team: 'Equipo de 4 integrantes',
      description: 'Primer puesto en la primera fase. El resultado corresponde únicamente a esta etapa, no a la clasificación final de toda la competencia.',
      contribution: 'Participación en equipo. Desglose individual pendiente de documentación.',
      image: '', url: '', tags: ['CTF', 'Primera fase']
    }
  ],
  recognition: [
    {
      id: 'upc', issuer: 'UPC', date: '2026-06-11', logo: 'imagenes/upclogo.jpg', image: 'imagenes/upcpresentacion.png', shortTitle: 'RootHunters: segundo puesto internacional',
      title: 'Estudiantes de Ingeniería de Ciberseguridad de la UPC obtienen segundo puesto mundial en competencia internacional de hacking',
      description: 'Reconocimiento institucional a RootHunters por el resultado en Pwn2Play Open CTF.',
      url: 'https://noticias.upc.edu.pe/2026/06/11/ciberseguridad-upc-ctf-mundial/', tags: ['Pwn2Play', 'Universidad']
    },
    {
      id: 'peru21', issuer: 'Perú21', date: '2026-09-02', logo: 'imagenes/peru21logo.png', image: 'imagenes/peru21presentacion.jpeg', shortTitle: 'Talento peruano en hacking ético',
      title: 'Estudiantes peruanos logran segundo lugar mundial en competencia de hacking ético',
      description: 'Cobertura nacional de la participación del equipo peruano en Pwn2Play Open CTF.',
      url: 'https://m.peru21.pe/tecnologia/estudiantes-peruanos-logran-segundo-lugar-mundial-en-competencia-de-hacking-etico/', tags: ['Pwn2Play', 'Prensa']
    },
    {
      id: 'andina', issuer: 'Agencia Andina', date: '2026-09-02', logo: 'imagenes/andinalogo.jpg', image: 'imagenes/andinapresetnacion.webp', shortTitle: 'Estudiantes peruanos destacan en CTF',
      title: 'Estudiantes universitarios destacan en competencia internacional de hacking ético',
      description: 'Publicación sobre la preparación y el resultado internacional de los cuatro estudiantes.',
      url: 'https://andina.pe/agencia/noticia-estudiantes-universitarios-destacan-competencia-internacional-hacking-etico-1089987.aspx', tags: ['Pwn2Play', 'Prensa']
    }
  ],
  projects: [
    {
      id: 'windows', title: 'Análisis de seguridad en Windows', issuer: 'Proyecto académico', logo: 'assets/logos/python-symbol.svg', date: '2025-08',
      description: 'Prueba de concepto de captura de entradas en Python, desarrollada por dos estudiantes en un laboratorio controlado para estudiar riesgos de confidencialidad.',
      details: ['Análisis de captura de pulsaciones y ventanas activas.', 'Estudio de comunicación mediante HTTP y SMTP.', 'Investigación académica colaborativa de dos estudiantes.'],
      scope: 'El alcance documentado no incluye pruebas de antivirus, evasión ni persistencia avanzada. No se publican credenciales, endpoints activos ni ejecutables de captura.',
      image: '', url: '', repositoryCandidate: 'https://github.com/kincito-pe/Trabajos',
      repositoryNote: 'Repositorio pendiente de confirmar; la URL propuesta devolvió 404 al revisarla el 20 de octubre de 2026.',
      tags: ['Python', 'Windows', 'Laboratorio']
    }
  ],
  practices: [
    {
      id: 'elastic', title: 'Análisis de eventos de seguridad con Elastic', issuer: 'Práctica del examen CJCA', logo: 'assets/logos/cjca.png', date: '2026',
      description: 'Práctica de análisis de eventos con Elastic realizada en el examen CJCA: investigación de registros y correlación temporal para contextualizar alertas y reconstruir actividad.',
      details: ['Investigación de registros y correlación temporal de eventos.', 'Revisión de alertas e identificación de actividad sospechosa.', 'Análisis de posibles falsos positivos.'],
      scope: 'Experiencia práctica de laboratorio; no corresponde a trabajo profesional remunerado ni a un informe técnico publicado.',
      image: '', url: '', tags: ['Elastic', 'Análisis de eventos', 'Blue Team']
    }
  ]
};
