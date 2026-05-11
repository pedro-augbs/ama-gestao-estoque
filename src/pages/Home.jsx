import { HeroSection } from '@/components/home/HeroSection'
import { CardServico } from '@/components/home/CardServico'
import { ComoFunciona } from '@/components/home/ComoFunciona'
import { servicos } from '@/data/mock'

export function Home() {
  return (
    <main>
      <HeroSection />

      <section id="servicos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Módulos do Sistema</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Tudo que a AMA precisa para gerenciar suas doações em um só lugar.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicos.map((servico) => (
              <CardServico key={servico.href} {...servico} />
            ))}
          </div>
        </div>
      </section>

      <ComoFunciona />
    </main>
  )
}
