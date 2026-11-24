import api, { temApi } from "@/api/axios";

export type Comentario = {
  id: string;
  bookId: string;
  authorName: string;
  body: string;
  createdAt: string;
};

const CHAVE = "verso-comentarios";

const iniciais: Comentario[] = [
  {
    id: "c1",
    bookId: "1",
    authorName: "Marina",
    body: "Terminei ontem e ainda estou pensando no final.",
    createdAt: "2026-11-20T15:00:00.000Z",
  },
];

function ler(): Comentario[] {
  if (typeof window === "undefined") {
    return iniciais;
  }

  const salvo = window.localStorage.getItem(CHAVE);
  if (!salvo) {
    return iniciais;
  }

  try {
    const lista = JSON.parse(salvo) as Comentario[];
    return Array.isArray(lista) ? lista : iniciais;
  } catch {
    return iniciais;
  }
}

function gravar(lista: Comentario[]) {
  window.localStorage.setItem(CHAVE, JSON.stringify(lista));
}

export async function getComentarios(bookId: string): Promise<Comentario[]> {
  if (!temApi()) {
    return ler()
      .filter((comentario) => comentario.bookId === bookId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  const response = await api.get<Comentario[]>(`/api/books/${bookId}/comments`);
  return response.data;
}

export async function addComentario(
  bookId: string,
  comentario: { authorName: string; body: string },
): Promise<Comentario> {
  if (!temApi()) {
    const novo: Comentario = {
      id: crypto.randomUUID(),
      bookId,
      authorName: comentario.authorName.trim(),
      body: comentario.body.trim(),
      createdAt: new Date().toISOString(),
    };
    gravar([novo, ...ler()]);
    return novo;
  }

  const response = await api.post<Comentario>(`/api/books/${bookId}/comments`, comentario);
  return response.data;
}

export async function editComentario(commentId: string, body: string): Promise<Comentario> {
  if (!temApi()) {
    const lista = ler();
    const comentario = lista.find((item) => item.id === commentId);
    if (!comentario) {
      throw new Error("Comentário não encontrado.");
    }

    comentario.body = body.trim();
    gravar(lista);
    return comentario;
  }

  const response = await api.put<Comentario>(`/api/comments/${commentId}`, { body });
  return response.data;
}

export async function deleteComentario(commentId: string): Promise<void> {
  if (!temApi()) {
    gravar(ler().filter((comentario) => comentario.id !== commentId));
    return;
  }

  await api.delete(`/api/comments/${commentId}`);
}
