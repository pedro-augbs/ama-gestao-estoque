import { BarChart3 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { metricas, entradas, saidas } from '@/data/mock'

const movimentacoes = [
  ...entradas.slice(0, 5).map((e) => ({ ...e, tipo: 'Entrada', parte: e.doador })),
  ...saidas.slice(0, 5).map((s) => ({ ...s, tipo: 'Saída', parte: s.beneficiario })),
].sort((a, b) => b.id - a.id).slice(0, 8)

export function Relatorios() {
  return (
    <main className="container mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
          <BarChart3 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Relatórios</h1>
          <p className="text-muted-foreground text-sm">Métricas e movimentações do estoque</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metricas.map((m) => (
          <Card key={m.label}>
            <CardHeader className="pb-2">
              <CardDescription>{m.label}</CardDescription>
              <CardTitle className="text-3xl text-primary">{m.valor}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{m.descricao}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Movimentações Recentes</CardTitle>
          <CardDescription>Últimas entradas e saídas registradas</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Parte</TableHead>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qtd.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movimentacoes.map((m, i) => (
                <TableRow key={i}>
                  <TableCell className="text-muted-foreground">{m.data}</TableCell>
                  <TableCell>
                    <Badge variant={m.tipo === 'Entrada' ? 'success' : 'info'}>{m.tipo}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{m.parte}</TableCell>
                  <TableCell>{m.item}</TableCell>
                  <TableCell className="text-right font-mono">{m.quantidade}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  )
}
