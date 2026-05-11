import { HandHeart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-background mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <HandHeart className="h-5 w-5 text-primary" />
            <span className="font-semibold">AMA — Amigos Mãos Abertas</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Pedro Augusto & Igor Salles — 2026
          </p>
        </div>
      </div>
    </footer>
  )
}
