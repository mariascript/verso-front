import api, { temApi } from "@/lib/api";

export const resenhasFicticias = [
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

export async function getResenhas() {
  if (!temApi()) {
    return resenhasFicticias;
  }

  const response = await api.get("/api/reviews");
  return response.data;
}
