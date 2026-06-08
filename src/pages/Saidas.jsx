import { useState, useEffect } from 'react'
import { PackageMinus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const API_URL = 'http://localhost:3001'

function formatarData(dataISO) {
  const [ano, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}/${ano}`
}

const hoje = new Date().toISOString().split('T')[0]
const formInicial = { beneficiario: '', item: '', quantidade: '', data: hoje }

export function Saidas() {
  const [saidas, setSaidas] = useState([])
  const [form, setForm] = useState(formInicial)
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    fetch(`${API_URL}/saidas`)
      .then((res) => res.json())
      .then((dados) => {
        setSaidas(dados)
        setCarregando(false)
      })
  }, [])

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setEnviando(true)

    const novaSaida = {
      beneficiario: form.beneficiario,
      item: form.item,
      quantidade: Number(form.quantidade),
      data: formatarData(form.data),
      status: 'Distribuído',
    }

    fetch(`${API_URL}/saidas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novaSaida),
    })
      .then((res) => res.json())
      .then((saida) => {
        setSaidas((prev) => [...prev, saida])
        setForm(formInicial)
        setEnviando(false)
      })
  }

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

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Registrar Nova Distribuição</CardTitle>
          <CardDescription>Preencha os dados e clique em cadastrar</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Beneficiário</label>
              <input
                name="beneficiario"
                value={form.beneficiario}
                onChange={handleChange}
                required
                placeholder="Ex: Família Silva"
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
                placeholder="Ex: 5"
                className="border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Data</label>
              <input
                name="data"
                type="date"
                value={form.data}
                onChange={handleChange}
                required
                className="border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
              <Button type="submit" disabled={enviando} className="w-full sm:w-auto">
                {enviando ? 'Cadastrando...' : 'Cadastrar Distribuição'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Distribuições Realizadas</CardTitle>
          <CardDescription>
            {carregando ? 'Carregando...' : `${saidas.length} registros encontrados`}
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
          )}
        </CardContent>
      </Card>
    </main>
  )
}
