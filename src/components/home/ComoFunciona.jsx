import { PackagePlus, Warehouse, PackageMinus, BarChart3 } from 'lucide-react'

const etapas = [
  {
    numero: '01',
    icon: PackagePlus,
    titulo: 'Receba',
    descricao: 'Registre os alimentos doados com data, doador e origem de cada contribuição.',
  },
  {
    numero: '02',
    icon: Warehouse,
    titulo: 'Armazene',
    descricao: 'Organize os itens por categoria e controle o estoque de forma eficiente.',
  },
  {
    numero: '03',
    icon: PackageMinus,
    titulo: 'Distribua',
    descricao: 'Registre as saídas para famílias, abrigos e parceiros da AMA.',
  },
  {
    numero: '04',
    icon: BarChart3,
    titulo: 'Monitore',
    descricao: 'Acompanhe relatórios e alertas automáticos para manter o estoque saudável.',
  },
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="py-20 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Funciona</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Um fluxo simples e eficiente para gerenciar cada doação da AMA, do recebimento
            à distribuição.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {etapas.map((etapa, index) => (
            <div key={etapa.numero} className="flex flex-col items-center text-center relative">
              {index < etapas.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-full h-[2px] bg-border" />
              )}
              <div className="relative z-10 w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mb-4">
                <etapa.icon className="h-7 w-7 text-primary" />
              </div>
              <span className="text-4xl font-black text-primary/20 leading-none mb-1">
                {etapa.numero}
              </span>
              <h3 className="text-lg font-semibold mb-2">{etapa.titulo}</h3>
              <p className="text-sm text-muted-foreground">{etapa.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
