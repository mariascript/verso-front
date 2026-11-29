"use client";

import { useEffect, useState } from "react";
import axios from "axios";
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
    queryFn: ({ signal }) => buscarLivros(textoEsperado, signal),
    enabled: textoEsperado.length >= MINIMO_LETRAS,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  return {
    livros: busca.data ?? [],
    isCarregando:
      texto.trim().length >= MINIMO_LETRAS && texto.trim() === textoEsperado && busca.isFetching,
    erro: busca.error,
    tempoEsgotado: axios.isAxiosError(busca.error) && busca.error.code === "ECONNABORTED",
  };
}
