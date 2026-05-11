import { HandHeart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-background mt-16">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <HandHeart className="h-5 w-5 text-primary" />
            <span className="font-semibold">AMA - Amigos Mãos Abertas</span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Transformando doações em esperança para quem mais precisa.
          </p>
          <p className="text-sm text-muted-foreground">
            Desenvolvido por{' '}
            <span className="text-primary font-medium">Dupla AMA © 2026</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
