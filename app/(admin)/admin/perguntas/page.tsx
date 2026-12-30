import Button from "@/components/shared/Button";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Lock, Plus } from "lucide-react";
import { obterPerguntas } from "./_lib/obterPerguntas";
import LinhaPergunta from "./_components/LinhaPergunta";
import Paginacao from "@/components/shared/Paginacao";
import Link from "next/link";
import BarraDeFiltragem from "./_components/BarraDeFiltragem";
import { obterCategorias } from "./_lib/obterCategorias";

type Props = {
   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
export default async function PerguntasPage({ searchParams }: Props) {
   const params = await searchParams;

   const filtros = {
      q: typeof params.q === "string" ? params.q : "",
      categoria: typeof params.categoria === "string" ? params.categoria : "",
      dificuldade: typeof params.dificuldade === "string" ? params.dificuldade : "",
      estado: typeof params.estado === "string" ? params.estado : "",
   };

   console.log(filtros);

   const page = Number((await searchParams).page) || 1;

   const [perguntas, categorias] = await Promise.all([obterPerguntas(page, 11, filtros), obterCategorias()]);

   return (
      <div>
         {/* Breadcrumb */}
         <div className="flex items-center justify-between mb-6">
            <p className="flex items-center gap-4 text-sm">
               <span>Painel administrativo</span> / <span className="text-white">Perguntas</span>
            </p>
            <div className="flex items-center text-xs gap-2">
               <Lock className="stroke-green-500 size-3.5 stroke-3" /> Área privada
            </div>
         </div>
         {/* Heading */}
         <div className="flex justify-between items-center">
            <div>
               <h1 className="mb-2 font-sora font-semibold text-[30px] text-white">Gestão de perguntas</h1>
               <p className="mb-10">Crie, organize e controle as perguntas utilizadas nas partidas do quiz.</p>
            </div>
            <Link href="perguntas/nova">
               <Button className="rounded-[8px] py-2.5">
                  <Plus /> Nova pergunta
               </Button>
            </Link>
         </div>
         {/* Listagem */}
         <div className="bg-azul-escuro rounded-[14px] overflow-hidden border border-cor-borda pb-6">
            <div>
               <div className="py-5 px-6 flex items-center">
                  <span className="font-sora text-lg font-semibold me-6 text-white">Banco de perguntas</span>{" "}
                  <span className="px-3 py-1 text-xs bg-azul-leve rounded-[5px] font-medium">{perguntas.totalPerguntas}</span>
               </div>
               <hr className="border-cor-borda" />
               {/* Filtragem */}
               <BarraDeFiltragem filtros={filtros} categorias={categorias} />
               {/* Listagem */}
               <Table className="**:text-texto-1 **:border-cor-borda">
                  <TableHeader className="**:border-none bg-azul-escuro2">
                     <TableRow className="*:px-6 *:text-xs">
                        <TableHead>Pergunta</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Dificuldade</TableHead>
                        <TableHead>Resposta correta</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Criada em</TableHead>
                        <TableHead>Ações</TableHead>
                     </TableRow>
                  </TableHeader>
                  <TableBody>
                     {perguntas.perguntas.map((pergunta, k) => (
                        <LinhaPergunta pergunta={pergunta} key={k} />
                     ))}
                  </TableBody>
               </Table>
               <div className="mt-3">
                  <Paginacao filtros={filtros} paginaAtual={perguntas.paginaAtual} totalPaginas={perguntas.totalPaginas} />
               </div>
            </div>
         </div>
      </div>
   );
}
