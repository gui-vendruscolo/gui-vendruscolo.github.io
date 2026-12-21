export const languages = { en: 'English', pt: 'Português' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** Every piece of interface text, in both languages. Page content lives in src/content and src/data. */
export const ui = {
  en: {
    'site.description': 'Guilherme, software engineer. Résumé, projects and the odd game.',
    'nav.projects': 'Projects',
    'nav.resume': 'Résumé',
    'nav.contact': 'Contact',
    'nav.desktop': 'Desktop',
    'nav.main': 'Main',
    'skip': 'Skip to content',
    'home.title': 'Guilherme, software engineer',
    'home.lead': "Hi, I'm Guilherme. I build software for the web and beyond: tools, graphics and, whenever I get the chance, games.",
    'home.sub': 'Open to new roles in any area of development.',
    'home.cta.projects': 'See projects',
    'home.cta.resume': 'Read résumé',
    'home.folder.open': 'Open the folder',
    'home.contact.title': 'Say hello',
    'home.contact.email': 'Email me',
    'home.contact.body': "I'm looking for my next role. If you have one in mind, or just want to talk about games and tools, write to me.",
    'icon.games': 'Games',
    'projects.title': 'Projects',
    'projects.intro': 'Things I built, on my own and for clients. Each page shows the project working and explains how it is built.',
    'projects.back': 'All projects',
    'project.stack': 'Built with',
    'project.links': 'Links',
    'project.media': 'Recording goes here',
    'video.play': 'Play the recording',
    'video.pause': 'Pause the recording',
    'projects.soon': 'More coming soon',
    'projects.soonNote': 'A few more projects are being recorded and written up.',
    'resume.title': 'Résumé',
    'resume.experience': 'Experience',
    'resume.skills': 'Skills',
    'resume.education': 'Education',
    'resume.languages': 'Languages',
    'resume.print': 'PDF résumé (in Portuguese)',
    'resume.present': 'present',
    'lang.suggest': 'Este site também está em português.',
    'lang.switch': 'Ver em português',
    'lang.dismiss': 'Close',
    'notfound.title': 'Page not found',
    'notfound.body': 'This address does not lead anywhere on the site. It may have moved, or the link has a typo.',
    'notfound.home': 'Go to the home page',
    'taskbar.lang': 'Language',
  },
  pt: {
    'site.description': 'Guilherme, engenheiro de software. Currículo, projetos e um ou outro jogo.',
    'nav.projects': 'Projetos',
    'nav.resume': 'Currículo',
    'nav.contact': 'Contato',
    'nav.desktop': 'Área de trabalho',
    'nav.main': 'Principal',
    'skip': 'Pular para o conteúdo',
    'home.title': 'Guilherme, engenheiro de software',
    'home.lead': 'Oi, eu sou o Guilherme. Faço software para a web e além: ferramentas, gráficos e, sempre que dá, jogos.',
    'home.sub': 'Aberto a novas vagas em qualquer área de desenvolvimento.',
    'home.cta.projects': 'Ver projetos',
    'home.cta.resume': 'Ler currículo',
    'home.folder.open': 'Abrir a pasta',
    'home.contact.title': 'Fale comigo',
    'home.contact.email': 'Me mande um e-mail',
    'home.contact.body': 'Estou procurando minha próxima vaga. Se você tem uma em mente, ou só quer conversar sobre jogos e ferramentas, me escreva.',
    'icon.games': 'Jogos',
    'projects.title': 'Projetos',
    'projects.intro': 'Coisas que construí, por conta própria e para clientes. Cada página mostra o projeto funcionando e explica como ele foi feito.',
    'projects.back': 'Todos os projetos',
    'project.stack': 'Feito com',
    'project.links': 'Links',
    'project.media': 'A gravação entra aqui',
    'video.play': 'Reproduzir a gravação',
    'video.pause': 'Pausar a gravação',
    'projects.soon': 'Mais projetos em breve',
    'projects.soonNote': 'Outros projetos estão sendo gravados e documentados.',
    'resume.title': 'Currículo',
    'resume.experience': 'Experiência',
    'resume.skills': 'Habilidades',
    'resume.education': 'Formação',
    'resume.languages': 'Idiomas',
    'resume.print': 'Currículo em PDF',
    'resume.present': 'atual',
    'lang.suggest': 'This site is also in English.',
    'lang.switch': 'View in English',
    'lang.dismiss': 'Fechar',
    'notfound.title': 'Página não encontrada',
    'notfound.body': 'Este endereço não leva a lugar nenhum do site. Talvez a página tenha mudado, ou o link tenha um erro de digitação.',
    'notfound.home': 'Ir para a página inicial',
    'taskbar.lang': 'Idioma',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Builds a link inside the site for a language: path('pt', 'resume/') → /pt/resume/ */
export function path(lang: Lang, to = '') {
  const clean = to.replace(/^\//, '');
  return `${base}${lang === defaultLang ? '' : `/${lang}`}/${clean}`;
}

/** A file in public/, with the base path: asset('projects/a.png') → /base/projects/a.png */
export function asset(file: string) {
  return `${base}/${file.replace(/^\//, '')}`;
}

/** The same page in the other language. `to` is the path without base or language prefix. */
export function other(lang: Lang): Lang {
  return lang === 'en' ? 'pt' : 'en';
}

/** Splits the current URL into its language and the rest of the path. */
export function splitPath(pathname: string): { lang: Lang; rest: string } {
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  p = p.replace(/^\//, '');
  if (p === 'pt' || p.startsWith('pt/')) return { lang: 'pt', rest: p.replace(/^pt\/?/, '') };
  return { lang: 'en', rest: p };
}
