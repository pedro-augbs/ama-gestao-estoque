import { ArrowDown, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  const scrollToCards = () => {
    document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToComoFunciona = () => {
    document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/40 via-background to-background" />
      <div className="container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground mb-6">
          <Package className="h-4 w-4" />
          AMA — Controle de Estoque
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Gerencie as doações da AMA{' '}
          <span className="text-primary">de forma simples e organizada</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Acompanhe entradas, saídas e alertas de estoque da ONG AMA — Amigos Mãos Abertas em um único lugar.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={scrollToCards} className="font-semibold">
            Acessar
          </Button>
          <Button size="lg" variant="outline" onClick={scrollToComoFunciona}>
            Como funciona <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
