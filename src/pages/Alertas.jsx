import { BellRing, AlertTriangle, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { alertas, alertasVencimento } from '@/data/mock'

export function Alertas() {
  return (
    <main className="container mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
          <BellRing className="h-5 w-5 text-red-600 dark:text-red-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Alertas de Estoque</h1>
          <p className="text-muted-foreground text-sm">Itens com quantidade abaixo do mínimo</p>
        </div>
      </div>

      {alertas.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-muted-foreground">Nenhum alerta ativo no momento.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {alertas.map((alerta) => (
            <Card key={alerta.id} className="border-red-200 dark:border-red-900/50">
              <CardContent className="flex items-center justify-between py-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-semibold">{alerta.item}</p>
                    <p className="text-sm text-muted-foreground">Categoria: {alerta.categoria}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <p className="text-sm text-muted-foreground">Estoque atual</p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">{alerta.atual}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Mínimo</p>
                    <p className="text-2xl font-bold">{alerta.minimo}</p>
                  </div>
                  <Badge variant="destructive">Crítico</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Vencendo em Breve</h2>
            <p className="text-muted-foreground text-sm">Produtos que vencem nos próximos 7 dias</p>
          </div>
        </div>

        {alertasVencimento.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-muted-foreground">Nenhum produto vencendo em breve.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {alertasVencimento.map((alerta) => (
              <Card key={alerta.id} className="border-primary/30">
                <CardContent className="flex items-center justify-between py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{alerta.item}</p>
                      <p className="text-sm text-muted-foreground">Vence em: {alerta.validade}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <p className="text-sm text-muted-foreground">Quantidade</p>
                      <p className="text-2xl font-bold">{alerta.quantidade}</p>
                    </div>
                    <Badge variant="default">
                      {alerta.diasRestantes === 1 ? '1 dia' : `${alerta.diasRestantes} dias`}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
