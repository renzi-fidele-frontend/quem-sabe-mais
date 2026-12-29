import { Input } from "@/components/ui/input";

const BarraDeFiltragem = () => {
   return (
      <section className="px-6 pt-3 pb-6">
         <div className="flex gap-3 flex-nowrap *:space-y-1 [&_input]:bg-azul-escuro2 [&_input]:border-cor-borda **:placeholder:text-texto-1 **:placeholder:text-xs [&_p]:text-xs">
            <div>
               <p>Pesquisa</p>
               <Input className="min-w-100" placeholder="Pesquisar pelo enunciado da pergunta..." />
            </div>
            <div>
               <p>Categoria</p>
               <Input />
            </div>
            <div>
               <p>Dificuldade</p>
               <Input />
            </div>
            <div>
               <p>Estado</p>
               <Input />
            </div>
         </div>
      </section>
   );
};

export default BarraDeFiltragem;
