import { useState, useEffect } from 'react'
import { PackagePlus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const API_URL = 'http://localhost:3001'

function formatarData(dataISO) {
  const [ano, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}/${ano}`
}

function getValidadeStatus(validade) {
  const [dia, mes, ano] = validade.split('/').map(Number)
  const dataValidade = new Date(ano, mes - 1, dia)
  const hoje = new Date()
  const diffMs = dataValidade - hoje
  const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
  if (diffDias < 0) return { label: 'Vencido', variant: 'destructive' }
  if (diffDias <= 7) return { label: `Vence em ${diffDias}d`, variant: 'default' }
  return { label: 'OK', variant: 'success' }
}

const hoje = new Date().toISOString().split('T')[0]
const formInicial = { doador: '', item: '', quantidade: '', data: hoje, validade: '' }

export function Entradas() {
  const [entradas, setEntradas] = useState([])
  const [form, setForm] = useState(formInicial)
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/entradas`)
      .then((res) => res.json())
      .then((dados) => {
        setEntradas(dados)
        setCarregando(false)
      })
  }, [])

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setEnviando(true)

    const novaEntrada = {
      doador: form.doador,
      item: form.item,
      quantidade: Number(form.quantidade),
      data: formatarData(form.data),
      validade: formatarData(form.validade),
      status: 'Recebido',
    }

    fetch(`${API_URL}/entradas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novaEntrada),
    })
      .then((res) => res.json())
      .then((entrada) => {
        setEntradas((prev) => [...prev, entrada])
        setForm(formInicial)
        setEnviando(false)
      })
  }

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

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Registrar Nova Doação</CardTitle>
          <CardDescription>Preencha os dados e clique em cadastrar</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Doador</label>
              <input
                name="doador"
                value={form.doador}
                onChange={handleChange}
                required
                placeholder="Nome do doador"
                className="border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Item</label>
              <input
                name="item"
                value={form.item}
                onChange={handleChange}
                required
                placeholder="Ex: Arroz (5kg)"
                className="border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Quantidade</label>
              <input
                name="quantidade"
                type="number"
                min="1"
                value={form.quantidade}
                onChange={handleChange}
                required
                placeholder="Ex: 100"
                className="border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Data de Recebimento</label>
              <input
                name="data"
                type="date"
                value={form.data}
                onChange={handleChange}
                required
                className="border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Validade</label>
              <input
                name="validade"
                type="date"
                value={form.validade}
                onChange={handleChange}
                required
                className="border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex items-end">
              <Button type="submit" disabled={enviando} className="w-full">
                {enviando ? 'Cadastrando...' : 'Cadastrar Doação'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Doações Recebidas</CardTitle>
          <CardDescription>
            {carregando ? 'Carregando...' : `${entradas.length} registros encontrados`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {carregando ? (
            <p className="text-sm text-muted-foreground text-center py-6">Buscando dados da API...</p>
          ) : (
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
          )}
        </CardContent>
      </Card>
    </main>
  )
}
