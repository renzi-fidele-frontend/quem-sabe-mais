"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import verificarPermissaoAdmin from "./verificarPermissaoAdmin";

const dificuldades = ["fácil", "média", "difícil"];

export async function aplicarFiltrosPerguntas(formData: FormData) {
   await verificarPermissaoAdmin();

   const params = new URLSearchParams();

   const pesquisa = String(formData.get("q") ?? "").trim();
   const categoria = String(formData.get("categoria") ?? "");
   const dificuldade = String(formData.get("dificuldade") ?? "");
   const estado = String(formData.get("estado") ?? "");

   if (pesquisa) params.set("q", pesquisa);

   if (categoria) params.set("categoria", categoria);

   if (dificuldades.includes(dificuldade)) {
      params.set("dificuldade", dificuldade);
   }

   if (estado === "true" || estado === "false") {
      params.set("estado", estado);
   }

   revalidatePath("/admin/perguntas");

   redirect(`/admin/perguntas${params.size ? `?${params.toString()}` : ""}`);
}


