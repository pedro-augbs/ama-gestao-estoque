import { PackagePlus } from 'lucide-react'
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
