import type {
  EducationItem,
  ExperienceItem,
  NavLink,
  PersonalInfo,
  Project,
  SkillGroup,
  Stat,
} from '../types/portfolio'
import navexaMap from '../assets/projects/navexa-map.webp'

export const personalInfo: PersonalInfo = {
  name: 'Leonardo Castro',
  fullName: 'Eyder Leonardo Castro Ortiz',
  title: 'Full Stack Developer',
  subtitle: 'Ingeniero Mecatrónico',
  summary:
    'Construyo aplicaciones web completas con React, Node.js y TypeScript: de la interfaz a la API y la base de datos.',
  differentiator:
    'Mi diferencial: vengo de la Mecatrónica y el IoT, así que llevo datos de sensores reales a interfaces en tiempo real.',
  highlights: ['Mecatrónica', 'IoT', 'Tiempo real'],
  email: 'leo.castro9306@gmail.com',
  phone: '+57 310 241 7932',
  whatsapp: 'https://wa.me/573102417932',
  github: 'https://github.com/hankcas',
  linkedin: 'https://www.linkedin.com/in/leonardo-castros',
  resume: '/cv-leonardo-castro.pdf',
  location: 'Bogotá, Colombia',
  available: true,
}

export const aboutText: string[] = [
  'Soy Leonardo Castro, Full Stack Developer con formación en Ingeniería Mecatrónica. Esa combinación me permite pensar en sistemas completos: desde el sensor que captura un dato hasta la interfaz que lo muestra en tiempo real.',
  'Pasé de mantener máquinas y programar PLCs en una planta industrial a desarrollar software: primero en una agencia digital con React, Vue.js y Node.js, y hoy en proyectos propios y como freelance.',
  'Desarrollo software para operaciones reales, desde la base de datos hasta la pantalla: una plataforma de monitoreo de flotas conectada a Wialon (Navexa), un gestor de órdenes de mantenimiento industrial y una API de pólizas con un agente de IA. Trabajo con React, Node.js, Python y Java.',
  'Actualmente profundizando en inteligencia artificial y arquitecturas cloud.',
]

export const stats: Stat[] = [
  { number: '3+', label: 'Años de experiencia' },
  { number: '10+', label: 'Proyectos entregados' },
  { number: '3', label: 'Títulos profesionales' },
  { number: 'IoT', label: 'Hardware + Software' },
]

export const skills: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'layers',
    items: ['React', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3 / SCSS', 'Responsive Design'],
  },
  {
    title: 'Backend',
    icon: 'server',
    items: ['Node.js', 'Express', 'Java', 'Spring Boot', 'APIs REST', 'SQL'],
  },
  {
    title: 'IoT & Hardware',
    icon: 'cpu',
    items: ['ESP32', 'PLCs', 'Sensores', 'Datos en tiempo real', 'MQTT'],
  },
  {
    title: 'Herramientas',
    icon: 'tool',
    items: ['Git / GitHub', 'Vercel', 'Scrum', 'VS Code', 'Postman', 'Google Workspace'],
  },
  {
    title: 'Inteligencia Artificial',
    icon: 'zap',
    items: ['Machine Learning', 'NLP', 'Prompt Engineering', 'ChatGPT API'],
  },
]

export const projects: Project[] = [
  {
    title: 'Navexa · Monitoreo de flotas',
    description: 'Plataforma web conectada a la API de rastreo Wialon: mapa en vivo, dashboard, gestión de conductores y pasajeros, historial de recorridos con reproducción, exportación a CSV y auditoría, con control de acceso por roles.',
    tech: ['React', 'TypeScript', 'TanStack Query', 'Leaflet', 'FastAPI', 'PostgreSQL'],
    github: 'https://github.com/hankcas/Navexa',
    demo: 'https://navexa-three.vercel.app',
    icon: 'navigation',
    featured: true,
    image: {
      src: navexaMap,
      alt: 'Mapa de Navexa con los vehículos de la flota agrupados sobre Colombia',
      credit: '© OpenStreetMap',
    },
    facts: ['490 pruebas automatizadas', 'Roles y permisos', 'Vercel + Render'],
  },
  {
    title: 'Monitor Dashboard Industrial',
    description: 'Monitoreo de una línea de producción con 4 sensores simulados (temperatura, humedad, presión y consumo), umbrales de alarma, gráfica de tendencia, registro de eventos y encendido/apagado desde una API en Express.',
    tech: ['React', 'Chart.js', 'Node.js', 'Express', 'CSS Modules'],
    github: 'https://github.com/hankcas/monitor-dashboard-app',
    demo: 'https://monitor-dashboard-app-mu.vercel.app',
    icon: 'activity',
  },
  {
    title: 'Pólizas API + Agente IA',
    description: 'API REST de pólizas y riesgos con reglas de negocio y seguridad por API key, más un agente de IA que responde en español: consulta la API con Gemini (function calling), lee las condiciones del seguro con RAG y pide confirmación antes de renovar o cancelar.',
    tech: ['Java 17', 'Spring Boot', 'Python', 'FastAPI', 'Gemini', 'RAG', 'Docker'],
    github: 'https://github.com/hankcas/polizas_api',
    demo: 'https://polizas-api-g8ew.onrender.com/swagger-ui.html',
    demoLabel: 'Probar API',
    icon: 'shield',
    facts: ['Agente IA con RAG', '69 pruebas automatizadas', 'Docker + Render'],
  },
  {
    title: 'Gestor de Mantenimiento Industrial',
    description: 'Órdenes de trabajo, máquinas, atrasos y fallas de una planta. El supervisor crea y asigna las órdenes, y el técnico las inicia y las cierra. Tiene una demo para entrar con un clic, sin registrarse.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/hankcas/Gestor-Mantenimiento',
    demo: 'https://gestor-mantenimiento-industrial.vercel.app',
    icon: 'wrench',
    facts: ['88 pruebas automatizadas', 'Roles y permisos', 'Vercel + Neon'],
  },
]

export const experience: ExperienceItem[] = [
  {
    period: 'Sep 2022 – Presente',
    title: 'Desarrollador Fullstack',
    company: 'Freelance',
    description: 'Desarrollo de aplicaciones web a medida con React y Node.js. Integración de APIs, dashboards y soluciones IoT para clientes directos.',
  },
  {
    period: 'Sep – Dic 2025',
    title: 'Profesional en Virtualización y TIC',
    company: 'Corporación Universitaria CENDA',
    description: 'Administración de plataformas educativas Moodle, soporte técnico y gestión de entornos virtuales de aprendizaje.',
  },
  {
    period: 'Ago 2024 – Jun 2025',
    title: 'Desarrollador Full Stack Jr',
    company: 'Agencia Digital Avanza',
    description: 'Desarrollo frontend con React y Vue.js, backend con Node.js y Express. Metodología Scrum con sprints semanales y despliegues continuos.',
  },
  {
    period: 'May 2022 – Jul 2024',
    title: 'Técnico Electromecánico',
    company: 'Lafayette',
    description: 'Mantenimiento electromecánico industrial, programación de PLCs y automatización de procesos en línea de producción.',
  },
]

export const education: EducationItem[] = [
  { year: '2025', title: 'Especialización en Desarrollo de Software', institution: 'Uniminuto — Profundización en arquitectura de aplicaciones y buenas prácticas' },
  { year: '2025', title: 'Bootcamp Fullstack', institution: 'Formación intensiva en React, Node.js, bases de datos y despliegue' },
  { year: '2021', title: 'Ingeniería Mecatrónica', institution: 'Universidad TEINCO — Integración de mecánica, electrónica y programación' },
  { year: '2017', title: 'Tecnólogo en Automatización Mecatrónica', institution: 'SENA — Automatización industrial, PLCs y control de procesos' },
]

export const navLinks: NavLink[] = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#contacto', label: 'Contacto' },
]