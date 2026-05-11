import { PackagePlus } from 'lucide-react'

function getValidadeStatus(validade) {
  const [dia, mes, ano] = validade.split('/').map(Number)
  const dataValidade = new Date(ano, mes - 1, dia)
  const hoje = new Date(2026, 4, 11) // 2026-05-11
  const diffMs = dataValidade - hoje
  const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
  if (diffDias < 0) return { label: 'Vencido', variant: 'destructive' }
  if (diffDias <= 7) return { label: `Vence em ${diffDias}d`, variant: 'default' }
  return { label: 'OK', variant: 'success' }
}
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { entradas } from '@/data/mock'

export function Entradas() {
  return (
    <main className="container mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
          <PackagePlus className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Controle de Entradas</h1>
          <p className="text-muted-foreground text-sm">Doações recebidas pela AMA</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Doações Recebidas</CardTitle>
          <CardDescription>{entradas.length} registros encontrados</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Doador</TableHead>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Quantidade</TableHead>
                <TableHead>Validade</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entradas.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="text-muted-foreground">{row.data}</TableCell>
                  <TableCell className="font-medium">{row.doador}</TableCell>
                  <TableCell>{row.item}</TableCell>
                  <TableCell className="text-right font-mono">{row.quantidade}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm">{row.validade}</span>
                      <Badge variant={getValidadeStatus(row.validade).variant} className="mt-1 w-fit text-xs">
                        {getValidadeStatus(row.validade).label}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="success">{row.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  )
}
