import axios from "axios";
import api, { temApi } from "@/lib/api";

type Resenha = {
  id: string;
  authorName: string;
  body: string;
  rating: number;
  likeCount: number;
};

export const resenhasFicticias: Resenha[] = [
  {
    id: "review-marina",
    authorName: "Marina",
    body: "Uma leitura que fica na cabeça muito depois da última página.",
    rating: 5,
    likeCount: 24,
  },
  {
    id: "review-lucas",
    authorName: "Lucas",
    body: "Personagens tão reais que parece que a gente esteve lá também.",
    rating: 5,
    likeCount: 18,
  },
  {
    id: "review-bianca",
    authorName: "Bianca",
    body: "Delicado, triste e bonito do jeito certo. Recomendo demais.",
    rating: 5,
    likeCount: 31,
  },
];

export async function getResenhas(): Promise<Resenha[]> {
  if (!temApi()) {
    return resenhasFicticias;
  }

  try {
    const response = await api.get<Resenha[]>("/api/reviews");
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return [];
    }
    throw error;
  }
}
