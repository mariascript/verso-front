export type LivroCard = {
  id: string;
  title: string;
  author: string;
  readers: string;
  rating: string;
  reviews: string;
  cover: string;
  description?: string;
  tags?: string[];
};

export type LivroInput = {
  title: string;
  author: string;
  cover: string;
  description: string;
  tags: string[];
};

export type LivroBusca = {
  idExterno: string;
  titulo: string;
  autor: string;
  descricao: string | null;
  capa: string | null;
  categorias: string[];
  isbn?: string[] | null;
  anoPublicacao?: number | null;
};
