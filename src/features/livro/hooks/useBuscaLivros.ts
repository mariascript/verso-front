"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { buscarLivros } from "@/features/livro/services/livroService";

const ESPERA_MS = 400;
const MINIMO_LETRAS = 2;

export function useBuscaLivros(texto: string) {
  const [textoEsperado, setTextoEsperado] = useState("");


  useEffect(() => {
    const textoLimpo = texto.trim();
    const atraso = textoLimpo.length >= MINIMO_LETRAS ? ESPERA_MS : 0;

    const timer = setTimeout(() => {
      setTextoEsperado(textoLimpo.length >= MINIMO_LETRAS ? textoLimpo : "");
    }, atraso);

    return () => clearTimeout(timer);
  }, [texto]);

  const busca = useQuery({
    queryKey: ["livros", "busca", textoEsperado],
    queryFn: () => buscarLivros(textoEsperado),
    enabled: textoEsperado.length >= MINIMO_LETRAS,
  });

  return {
    livros: busca.data ?? [],
    isCarregando: textoEsperado.length >= MINIMO_LETRAS && busca.isFetching,
    erro: busca.error,
  };
}
