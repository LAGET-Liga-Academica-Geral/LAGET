export interface NavLink {
  label: string;
  href: string;
}

export interface Nucleus {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  courses: string[];
}

export interface Partner {
  name: string;
  /** Caminho do logo (coloque o arquivo em public/partners/). */
  logo?: string;
  url?: string;
  /** Ex.: "Patrocinador", "Apoio institucional", "Vagas de estágio". */
  category?: string;
}

export interface Contact {
  advisor: string;
  email: string;
  instagram: string;
  instagramUrl: string;
}
