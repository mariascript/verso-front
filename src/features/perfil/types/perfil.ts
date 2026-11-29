export type Perfil = {
  id: number;
  nomeExibicao: string;
  bio: string | null;
  avatar: string | null;
  usuarioId: number;
};

export type PerfilInput = {
  nomeExibicao: string;
  bio: string;
  avatar: string;
};