import { PackageMinus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { saidas } from '@/data/mock'

export function Saidas() {
  return (
    <main className="container mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
          <PackageMinus className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Controle de Saídas</h1>
          <p className="text-muted-foreground text-sm">Distribuições realizadas pela AMA</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Distribuições Realizadas</CardTitle>
          <CardDescription>{saidas.length} registros encontrados</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Beneficiário</TableHead>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Quantidade</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {saidas.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="text-muted-foreground">{row.data}</TableCell>
                  <TableCell className="font-medium">{row.beneficiario}</TableCell>
                  <TableCell>{row.item}</TableCell>
                  <TableCell className="text-right font-mono">{row.quantidade}</TableCell>
                  <TableCell>
                    <Badge variant="info">{row.status}</Badge>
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
