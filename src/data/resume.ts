// Résumé content, from "Guilherme Silva - Desenvolvedor Full Stack.pdf".
// Text that differs by language is written as { en, pt }.
import type { Lang } from '../i18n/ui';

type Text = { en: string; pt: string };
export const t = (text: Text | string, lang: Lang) => (typeof text === 'string' ? text : text[lang]);

// The phone number from the PDF is left off on purpose: this page is public and gets indexed.
export const contact = {
  email: 'guilherme.vensilva@gmail.com',
  github: 'https://github.com/gui-vendruscolo',
  linkedin: 'https://www.linkedin.com/in/guilhermevendruscolocangemi',
};

export const profile = {
  name: 'Guilherme Silva',
  role: { en: 'Software engineer bringing fun ideas to life', pt: 'Engenheiro de software dando vida a ideias divertidas' } satisfies Text,
  // Who you are first, the proof second: the experience list below already carries the details.
  summary: {
    en: "I'm a software engineer who likes owning a product end to end, from the first architecture sketch to the app in the stores and the dashboards in production. At Quartavia I did exactly that as the only developer, and the product now serves more than 2,000 users. Outside work I build the things I wish existed, like tools for pixel artists, and I'm always looking for a reason to make games.",
    pt: 'Sou engenheiro de software e gosto de cuidar de um produto de ponta a ponta, do primeiro rascunho da arquitetura ao app nas lojas e aos painéis em produção. Na Quartavia fiz exatamente isso, como único desenvolvedor, e hoje o produto atende mais de 2.000 usuários. Fora do trabalho, construo as coisas que eu queria que existissem, como ferramentas para pixel art, e estou sempre procurando um motivo para fazer jogos.',
  } satisfies Text,
};

export type Job = {
  company: string;
  role: Text;
  start: string; // "2021-03"
  end?: string; // leave out for a current job
  points: Text[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: 'Quartavia',
    role: { en: 'Full stack developer', pt: 'Desenvolvedor full stack' },
    start: '2025-05',
    points: [
      {
        en: "As the only developer and technical lead, I owned the architecture, development and launch of the company's first SaaS (Node.js, NestJS, Next.js, React, TypeScript), which now has more than 2,000 users.",
        pt: 'Como único desenvolvedor e referência técnica, conduzi de ponta a ponta a arquitetura, o desenvolvimento e o lançamento do primeiro SaaS da empresa (Node.js, NestJS, Next.js, React, TypeScript), hoje com mais de 2.000 usuários.',
      },
      {
        en: 'Built and maintained scalable REST APIs on the backend and component-based React interfaces on the frontend, with a focus on code quality and user experience.',
        pt: 'Construí e mantive APIs REST escaláveis no backend e interfaces React componentizadas no frontend, com foco em qualidade de código e experiência do usuário.',
      },
      {
        en: "Built the product's mobile app in React Native, connected to the APIs, and published it on the App Store and Google Play.",
        pt: 'Desenvolvi o aplicativo mobile do produto em React Native, integrado às APIs, e o publiquei na App Store e na Google Play Store.',
      },
      {
        en: 'Designed the AWS infrastructure (EC2, S3, SQS), deploying the applications as Docker containers on EC2 and managing processes with PM2 in the other environments.',
        pt: 'Projetei a infraestrutura na AWS (EC2, S3, SQS), com deploy das aplicações em containers Docker nas instâncias EC2 e gerenciamento de processos com PM2 nos demais ambientes.',
      },
      {
        en: 'Set up Grafana for application observability, handling monitoring, troubleshooting and incident response in production.',
        pt: 'Implantei e configurei o Grafana para observabilidade das aplicações, realizando monitoramento, troubleshooting e resolução de incidentes em produção.',
      },
      {
        en: 'Built CI/CD pipelines with GitHub Actions, with separate production and staging environments, automated tests and internal validation apps.',
        pt: 'Estruturei pipelines de CI/CD com GitHub Actions, com ambientes de produção e homologação separados, além de testes automatizados e aplicações internas de validação.',
      },
      {
        en: 'Built an AI customer service chatbot for WhatsApp, integrated with the platform and running in production on AWS, and a lead capture platform that contributed to 5 direct sales.',
        pt: 'Desenvolvi um chatbot de atendimento com IA para WhatsApp, integrado à plataforma e com deploy em produção na AWS, e uma plataforma de captação de leads que contribuiu para 5 vendas diretas.',
      },
    ],
    stack: ['TypeScript', 'Node.js', 'NestJS', 'Next.js', 'React', 'React Native', 'AWS', 'Docker', 'GitHub Actions', 'Grafana'],
  },
  {
    company: 'Octobit Jr.',
    role: { en: 'Frontend developer (junior enterprise)', pt: 'Desenvolvedor frontend (empresa júnior)' },
    start: '2023-10',
    end: '2024-08',
    points: [
      {
        en: 'Built interfaces and reusable components with React, Next.js, TypeScript and CSS, with a focus on responsiveness, accessibility and visual consistency.',
        pt: 'Desenvolvi interfaces e componentes reutilizáveis com React, Next.js, TypeScript e CSS, com foco em responsividade, acessibilidade e padronização visual.',
      },
      {
        en: 'Turned business and UX requirements into working interfaces, together with designers and analysts, using Figma and interactive prototypes.',
        pt: 'Transformei requisitos de negócio e UX em interfaces funcionais, em colaboração com designers e analistas, utilizando Figma e prototipação interativa.',
      },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'CSS', 'Figma'],
  },
  {
    company: 'Opus Software',
    role: { en: 'Full stack intern', pt: 'Estagiário full stack' },
    start: '2022-08',
    end: '2023-09',
    points: [
      {
        en: 'Built interfaces for a financial sector web platform with React, TypeScript, HTML5 and CSS, creating reusable, standardised components.',
        pt: 'Desenvolvi interfaces para plataforma web do setor financeiro com React, TypeScript, HTML5 e CSS, criando componentes reutilizáveis e padronizados.',
      },
      {
        en: 'Implemented and tested REST APIs in Java with Spring Boot, including authentication flows and integration with the frontend.',
        pt: 'Implementei e testei APIs REST em Java com Spring Boot, incluindo fluxos de autenticação e integração com o frontend.',
      },
      {
        en: 'Worked in cross-functional teams with Git and Scrum, taking part in sprints, refinement and task management.',
        pt: 'Atuei em times multidisciplinares com Git e Scrum, participando de sprints, refinamentos e gestão de tarefas.',
      },
    ],
    stack: ['React', 'TypeScript', 'Java', 'Spring Boot', 'Scrum'],
  },
];

export const skills: { group: Text; items: Text | string }[] = [
  {
    group: { en: 'Programming languages', pt: 'Linguagens' },
    items: 'TypeScript, JavaScript, Java, Python, SQL, HTML5, CSS/SCSS',
  },
  {
    group: { en: 'Backend', pt: 'Backend' },
    items: {
      en: 'Node.js, NestJS, Spring Boot, REST APIs, messaging (AWS SQS), async processing, authentication, service integration',
      pt: 'Node.js, NestJS, Spring Boot, APIs REST, mensageria (AWS SQS), processamento assíncrono, autenticação, integração entre serviços',
    },
  },
  {
    group: { en: 'Frontend and mobile', pt: 'Frontend e mobile' },
    items: {
      en: 'React, Next.js, React Native, Tailwind CSS, component design, state management (Zustand), responsive interfaces, accessibility',
      pt: 'React, Next.js, React Native, Tailwind CSS, componentização, gerenciamento de estado (Zustand), interfaces responsivas, acessibilidade',
    },
  },
  {
    group: { en: 'Databases', pt: 'Banco de dados' },
    items: { en: 'PostgreSQL (Supabase), relational databases', pt: 'PostgreSQL (Supabase), bancos de dados relacionais' },
  },
  {
    group: { en: 'Cloud, DevOps and observability', pt: 'Cloud, DevOps e observabilidade' },
    items: {
      en: 'AWS (EC2, S3, SQS), Docker, PM2, GitHub Actions, CI/CD, Grafana, monitoring, troubleshooting, production and staging environments',
      pt: 'AWS (EC2, S3, SQS), Docker, PM2, GitHub Actions, CI/CD, Grafana, monitoramento, troubleshooting, ambientes de produção e homologação',
    },
  },
  {
    group: { en: 'Tools and methods', pt: 'Ferramentas e metodologias' },
    items: {
      en: 'Git, GitHub, automated testing, Scrum, Postman, Figma, AI chatbots and process automation',
      pt: 'Git, GitHub, testes automatizados, Scrum, Postman, Figma, chatbots com IA e automação de processos',
    },
  },
];

export const education: { school: Text; course: Text; years: string }[] = [
  {
    school: { en: 'University of São Paulo (USP)', pt: 'Universidade de São Paulo (USP)' },
    course: { en: "Bachelor's in Computer Science", pt: 'Bacharelado em Ciência da Computação' },
    years: '2020–2024',
  },
];

/** Spoken languages. The section is hidden while this list is empty. */
export const spokenLanguages: Text[] = [
  { en: 'Portuguese, native', pt: 'Português, nativo' },
  { en: 'English, proficient', pt: 'Inglês, proficiente' },
];

const months = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
};

/** "2021-03" → "Mar 2021" / "mar 2021". */
export function month(value: string | undefined, lang: Lang, present: string) {
  if (!value) return present;
  const m = /^(\d{4})-(\d{2})$/.exec(value);
  if (!m) return value;
  return `${months[lang][Number(m[2]) - 1]} ${m[1]}`;
}
