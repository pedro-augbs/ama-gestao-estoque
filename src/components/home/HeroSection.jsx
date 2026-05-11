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
          Sistema de Gestão de Estoque
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Gestão de estoque para{' '}
          <span className="text-primary">quem faz a diferença</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Controle as doações da AMA com eficiência e transparência. Gerencie entradas,
          saídas e monitore o estoque de alimentos em tempo real.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={scrollToCards} className="font-semibold">
            Acessar Sistema
          </Button>
          <Button size="lg" variant="outline" onClick={scrollToComoFunciona}>
            Saiba mais <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
