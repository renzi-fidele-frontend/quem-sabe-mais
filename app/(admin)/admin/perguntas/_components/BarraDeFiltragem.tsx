import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { ICategoria } from "@/models/Categoria";
import { DificuldadePergunta } from "@/models/Pergunta";
import { aplicarFiltrosPerguntas } from "../_lib/aplicarFiltrosPerguntas";
import { limparFiltrosPerguntas } from "../_lib/limparFiltros";

type Props = {
   categorias: ICategoria[];
   filtros?: {
      q?: string;
      categoria?: string;
      dificuldade?: string;
      estado?: string;
   };
};

const BarraDeFiltragem = ({ categorias, filtros }: Props) => {
   const dificuldades: DificuldadePergunta[] = ["fácil", "média", "difícil"];

   const estados = [
      { label: "Todos", value: "" },
      { label: "Ativo", value: "true" },
      { label: "Inativo", value: "false" },
   ];

   return (
      <form action={aplicarFiltrosPerguntas} className="px-6 pt-3 pb-5 flex items-end">
         <div className="flex gap-3 *:flex *:flex-col *:gap-1.5 [&_input]:bg-azul-escuro2 [&_input]:border-cor-borda **:placeholder:text-texto-1 **:placeholder:text-xs [&_label]:text-xs">
            {/* Pesquisa */}
            <fieldset>
               <label>Pesquisa</label>
               <Input
                  name="q"
                  defaultValue={filtros?.q ?? ""}
                  className="min-w-100 h-10 cursor-pointer"
                  placeholder="Pesquisar pelo enunciado da pergunta..."
               />
            </fieldset>

            {/* Categoria */}
            <fieldset>
               <label>Categoria</label>
               <Select
                  name="categoria"
                  defaultValue={filtros?.categoria ?? ""}
                  items={categorias.map((item) => ({
                     label: item.nome,
                     value: item._id.toString(),
                  }))}
               >
                  <SelectTrigger className="w-full bg-azul-escuro2 text-xs! h-10! border-cor-borda cursor-pointer">
                     <SelectValue className="text-texto-1 capitalize w-40" placeholder="Todas as categorias" />
                  </SelectTrigger>

                  <SelectContent className="bg-azul-escuro2 text-white border border-cor-borda w-50">
                     <SelectGroup>
                        <SelectItem value="">Todas as categorias</SelectItem>
                        {categorias.map((item) => (
                           <SelectItem className="capitalize" key={item._id.toString()} value={item._id.toString()}>
                              {item.nome}
                           </SelectItem>
                        ))}
                     </SelectGroup>
                  </SelectContent>
               </Select>
            </fieldset>

            {/* Dificuldade */}
            <fieldset>
               <label>Dificuldade</label>
               <Select name="dificuldade" defaultValue={filtros?.dificuldade ?? ""}>
                  <SelectTrigger className="w-full bg-azul-escuro2 text-xs! h-10! border-cor-borda cursor-pointer">
                     <SelectValue className="text-texto-1 capitalize w-30" placeholder="Todas" />
                  </SelectTrigger>

                  <SelectContent className="bg-azul-escuro2 text-white border border-cor-borda">
                     <SelectItem value="">Todas</SelectItem>
                     <SelectGroup>
                        {dificuldades.map((item) => (
                           <SelectItem className="capitalize" key={item} value={item}>
                              {item}
                           </SelectItem>
                        ))}
                     </SelectGroup>
                  </SelectContent>
               </Select>
            </fieldset>

            {/* Estado */}
            <fieldset>
               <label>Estado</label>
               <Select name="estado" defaultValue={filtros?.estado ?? ""} items={estados}>
                  <SelectTrigger className="w-full bg-azul-escuro2 text-xs! h-10! border-cor-borda cursor-pointer">
                     <SelectValue className="text-texto-1 capitalize w-30" placeholder="Todos" />
                  </SelectTrigger>

                  <SelectContent className="bg-azul-escuro2 text-white border border-cor-borda">
                     <SelectGroup>
                        {estados.map((item) => (
                           <SelectItem className="capitalize" key={item.value} value={item.value}>
                              {item.label}
                           </SelectItem>
                        ))}
                     </SelectGroup>
                  </SelectContent>
               </Select>
            </fieldset>
         </div>

         {/* Ações */}
         <div className="flex items-center gap-3 ms-5 *:px-4 *:py-2.5 *:rounded-lg *:font-semibold text-sm *:border *:border-cor-borda *:cursor-pointer">
            <button type="submit" className="bg-tema text-black">
               Aplicar filtros
            </button>

            <button type="submit" formAction={limparFiltrosPerguntas} className="bg-azul-escuro2">
               Limpar os filtros
            </button>
         </div>
      </form>
   );
};

export default BarraDeFiltragem;
