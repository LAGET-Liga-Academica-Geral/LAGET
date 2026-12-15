/**
 * Todo o conteúdo do site fica aqui.
 * Para mudar um texto, um núcleo, um projeto ou um parceiro, edite este arquivo:
 * os componentes não precisam ser alterados.
 */
import type { Contact, NavLink, Nucleus, Partner, Project } from '@/types/content';

export const navLinks: NavLink[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Núcleos', href: '#nucleos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Parceiros', href: '#parceiros' },
  { label: 'Conferência 2027', href: '#conferencia' },
];

export const navigation = {
  skipToContent: 'Pular para o conteúdo',
  primaryLabel: 'Principal',
  mobileLabel: 'Menu móvel',
  openMenuLabel: 'Abrir menu',
  closeMenuLabel: 'Fechar menu',
  participateCta: 'Quero participar',
};

export const hero = {
  eyebrow: 'Uniruy Wyden · Salvador',
  title: 'Engenharias e Tecnologia, na prática.',
  description:
    'A LAGET é o braço de inovação prática, integração profissional e representatividade estudantil dos cursos de Tecnologia e Engenharia da Uniruy.',
  primaryCta: { label: 'Quero fazer parte', href: '#participar' },
  secondaryCta: { label: 'Conheça os núcleos', href: '#nucleos' },
};

export const nucleiSection = {
  eyebrow: 'Quatro frentes de atuação',
  title: 'Núcleos da liga',
  description:
    'Quatro diretorias, sob orientação docente, para a liga funcionar sem sobrecarregar a gestão estudantil.',
};

export const nuclei: Nucleus[] = [
  {
    id: 'relacoes',
    number: '01',
    title: 'Relações Institucionais e Mercado',
    subtitle: 'Parceria CREA / CREA-Jr e empresas parceiras',
    description:
      'Ponte com o CREA-BA e o CREA-Jr, integração entre TI e Engenharias e captação de empresas para palestras, visitas técnicas, patrocínios e vagas de estágio e emprego.',
  },
  {
    id: 'fabrica',
    number: '02',
    title: 'Fábrica de Software',
    subtitle: 'Laboratório interno para demandas da faculdade',
    description:
      'Squads multidisciplinares de Dev, Banco de Dados, Segurança da Informação e UX desenvolvem sistemas reais para o campus e transformam o trabalho em portfólio, horas complementares e extensão.',
  },
  {
    id: 'eventos',
    number: '03',
    title: 'Eventos e Inovação',
    subtitle: 'Conferência de Blockchain (2027)',
    description:
      'Comitê organizador estudantil responsável por chamada de trabalhos, recepção de palestrantes, parcerias institucionais, credenciamento e logística no campus.',
  },
  {
    id: 'gamedev',
    number: '04',
    title: 'GameDev e Competições',
    subtitle: 'Jogos, hackathons e campeonatos',
    description:
      'Estúdio de jogos com game jams em Unity, Unreal e Godot, hackathons, CTFs de segurança, maratonas de programação e treino de equipes para representar a faculdade fora dela.',
  },
];

export const projectsSection = {
  eyebrow: 'Projetos integradores',
  title: 'Cursos diferentes, um mesmo laboratório',
  description: 'Cada projeto reúne alunos de várias engenharias e de TI, com papel definido para cada curso.',
  coursesLabel: 'Cursos envolvidos',
};

export const projects: Project[] = [
  {
    title: 'Canteiro de obras com IoT e monitoramento estrutural',
    description:
      'Sensores de umidade, vibração e recalque para obras ou para a manutenção predial do campus, com painel em tempo real para os engenheiros.',
    courses: ['Eng. Civil', 'Eng. Elétrica', 'Eng. de Computação'],
  },
  {
    title: 'Estufa didática automatizada com IA e telemetria',
    description:
      'Mini estufa inteligente que monitora variáveis ambientais em tempo real e prevê a necessidade de irrigação.',
    courses: ['Eng. Agronômica', 'Eng. Elétrica', 'Eng. de Computação'],
  },
  {
    title: 'Smart Campus: logística e gestão de resíduos',
    description:
      'Mapeamento de fluxos, lixeiras inteligentes com sensores e um painel de indicadores de sustentabilidade para a administração.',
    courses: ['Eng. de Produção', 'Eng. Civil', 'Eng. de Computação'],
  },
  {
    title: 'Automação de baixo custo para pequenos produtores',
    description:
      'Projeto de extensão com protótipos acessíveis, como fertirrigação controlada por aplicativo e análise de solo de baixo custo.',
    courses: ['Eng. Agronômica', 'Eng. de Produção', 'Eng. Elétrica', 'Eng. de Computação'],
  },
];

export const partnersSection = {
  eyebrow: 'Empresas parceiras',
  title: 'Quem constrói a LAGET com a gente',
  description:
    'Empresas e instituições que apoiam a liga com palestras, visitas técnicas, patrocínios e vagas de estágio e emprego.',
  emptyMessage: 'As primeiras parcerias estão a caminho.',
  placeholderLabel: 'Sua empresa aqui',
  ctaTitle: 'Sua empresa pode ser parceira',
  ctaDescription:
    'Aproxime sua marca de alunos de TI e de todas as Engenharias da Uniruy: palestras, desafios técnicos, patrocínio de eventos e divulgação de vagas.',
  ctaLabel: 'Quero ser parceiro',
  ctaSubject: 'Parceria com a LAGET',
};

/**
 * Lista de parceiros. Enquanto estiver vazia, o site mostra espaços reservados.
 * Exemplo:
 *   { name: 'Empresa X', logo: 'partners/empresa-x.svg', url: 'https://empresax.com.br', category: 'Patrocinador' },
 */
export const partners: Partner[] = [
  // TODO: adicionar o logo (public/partners/crea-jr.svg) e o link oficial quando tiver.
  { name: 'CREA-Jr', category: 'Parceria institucional' },
];

export const summit = {
  eyebrow: 'Em 2027',
  title: 'Salvador Blockchain Summit',
  description:
    'A grande conferência estudantil da liga, para posicionar a Uniruy como referência em Web3, segurança da informação e novas tecnologias na Bahia.',
  cta: { label: 'Quero ajudar a organizar', href: '#participar' },
};

export const recruitment = {
  eyebrow: 'Recrutamento',
  title: 'Faça parte da LAGET',
  description:
    'Alunos de TI e de todas as Engenharias podem entrar para as equipes técnicas e organizadoras. A convocação será divulgada por WhatsApp e e-mail.',
  successTitle: 'Interesse enviado!',
  successMessage: 'Obrigado. Você receberá a convocação por WhatsApp e e-mail.',
  successResetLabel: 'Enviar outra resposta',
  submitLabel: 'Enviar interesse',
  submittingLabel: 'Enviando…',
  fields: {
    name: { label: 'Nome completo', placeholder: 'Seu nome' },
    email: { label: 'E-mail', placeholder: 'voce@email.com' },
    whatsapp: { label: 'WhatsApp', placeholder: '(71) 91234-5678' },
    course: { label: 'Curso e semestre', placeholder: 'Ex.: Engenharia de Computação, 3º' },
    nucleus: {
      label: 'Núcleo de interesse',
      emptyOption: 'Escolha um núcleo',
      unsureOption: 'Ainda não sei',
    },
  },
  validation: {
    nameRequired: 'Informe seu nome completo.',
    nameFull: 'Digite nome e sobrenome.',
    emailRequired: 'Informe seu e-mail.',
    emailInvalid: 'E-mail inválido.',
    whatsappRequired: 'Informe seu WhatsApp.',
    whatsappIncomplete: 'Número incompleto. Use DDD + número.',
    courseRequired: 'Informe seu curso e semestre.',
    nucleusRequired: 'Escolha um núcleo.',
  },
};

// TODO: preencher com os dados reais da liga.
export const contact: Contact = {
  advisor: 'Prof. Vagner Oliveira Pimentel Pereira',
  email: '[E-MAIL DA LIGA]',
  instagram: '[@PERFIL DA LIGA]',
  instagramUrl: '#',
};

export const footer = {
  advisorLabel: 'Docente orientador',
  emailLabel: 'E-mail',
  instagramLabel: 'Instagram',
  copyrightNote: 'Liga acadêmica da Uniruy Wyden',
};

export const organization = {
  name: 'LAGET',
  fullName: 'Liga Acadêmica Geral das Engenharias e Tecnologia',
  logoAlt: 'LAGET — Liga Acadêmica Geral das Engenharias e Tecnologia',
  institution: 'Uniruy Wyden · Salvador',
};
