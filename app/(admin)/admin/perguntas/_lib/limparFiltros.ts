"use server";
import { revalidatePath } from "next/cache";
import verificarPermissaoAdmin from "./verificarPermissaoAdmin";
import { redirect } from "next/navigation";

export async function limparFiltrosPerguntas() {
   await verificarPermissaoAdmin();

   revalidatePath("/admin/perguntas");

   redirect("/admin/perguntas");
}
