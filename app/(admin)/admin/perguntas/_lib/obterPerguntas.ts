"use server";

import { Types } from "mongoose";
import { IPergunta, Pergunta } from "@/models/Pergunta";
import verificarPermissaoAdmin from "./verificarPermissaoAdmin";

export interface IPerguntaComCategoria extends Omit<IPergunta, "categoria"> {
   categoria: {
      _id: string;
      nome: string;
   };
}

type FiltrosPerguntas = {
   q?: string;
   categoria?: string;
   dificuldade?: string;
   estado?: string;
};

export async function obterPerguntas(paginaAtual = 1, limitePorPagina = 10, filtros: FiltrosPerguntas = {}) {
   await verificarPermissaoAdmin();

   // Construir filtros MongoDB
   const filtro: Record<string, unknown> = {};

   // Pesquisa pelo enunciado
   if (filtros.q?.trim()) {
      const pesquisaEscapada = filtros.q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filtro.enunciado = {
         $regex: pesquisaEscapada,
         $options: "i",
      };
   }

   // Categoria
   if (filtros.categoria && Types.ObjectId.isValid(filtros.categoria)) {
      filtro.categoria = new Types.ObjectId(filtros.categoria);
   }

   // Dificuldade
   if (["fácil", "média", "difícil"].includes(filtros.dificuldade ?? "")) {
      filtro.dificuldade = filtros.dificuldade;
   }

   // Estado
   if (filtros.estado === "true" || filtros.estado === "false") {
      filtro.ativa = filtros.estado === "true";
   }

   // Contar apenas os resultados filtrados
   const totalPerguntas = await Pergunta.countDocuments(filtro);

   // Calcular paginação
   const totalPaginas = Math.max(1, Math.ceil(totalPerguntas / limitePorPagina));

   paginaAtual = Math.min(Math.max(1, Math.floor(paginaAtual)), totalPaginas);

   const skip = (paginaAtual - 1) * limitePorPagina;

   // Consultar perguntas
   const perguntas = await Pergunta.find(filtro)
      .populate("categoria")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitePorPagina)
      .lean<IPerguntaComCategoria[]>();

   return {
      perguntas,
      totalPerguntas,
      totalPaginas,
      paginaAtual,
      limitePorPagina,
   };
}
