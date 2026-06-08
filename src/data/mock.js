import { PackagePlus, PackageMinus, BarChart3, BellRing } from 'lucide-react'

export const servicos = [
  {
    icon: PackagePlus,
    title: 'Controle de Entradas',
    description: 'Registre as doações recebidas com data, doador, quantidade e validade.',
    href: '/entradas',
  },
  {
    icon: PackageMinus,
    title: 'Controle de Saídas',
    description: 'Registre as distribuições feitas para famílias e instituições parceiras.',
    href: '/saidas',
  },
  {
    icon: BarChart3,
    title: 'Relatórios',
    description: 'Veja o resumo do estoque e as últimas movimentações registradas.',
    href: '/relatorios',
  },
  {
    icon: BellRing,
    title: 'Alertas de Estoque',
    description: 'Itens com quantidade abaixo do mínimo ou com validade próxima.',
    href: '/alertas',
  },
]

export const metricas = [
  { label: 'Total de Itens em Estoque', valor: '1.203', descricao: 'unidades cadastradas' },
  { label: 'Doações Recebidas', valor: '418', descricao: 'este mês' },
  { label: 'Distribuições Realizadas', valor: '231', descricao: 'este mês' },
  { label: 'Itens em Nível Crítico', valor: '4', descricao: 'requerem atenção' },
]

export const alertas = [
  { id: 1, item: 'Leite em Pó (400g)', atual: 3, minimo: 20, categoria: 'Laticínios' },
  { id: 2, item: 'Óleo de Soja (900ml)', atual: 5, minimo: 15, categoria: 'Óleos' },
  { id: 3, item: 'Açúcar (1kg)', atual: 2, minimo: 10, categoria: 'Temperos' },
  { id: 4, item: 'Sardinha em Lata', atual: 4, minimo: 12, categoria: 'Proteínas' },
]

export const alertasVencimento = [
  { id: 3, item: 'Óleo de Soja (900ml)', validade: '14/05/2026', quantidade: 60, diasRestantes: 3 },
  { id: 6, item: 'Leite em Pó (400g)', validade: '12/05/2026', quantidade: 35, diasRestantes: 1 },
  { id: 8, item: 'Sardinha em Lata', validade: '13/05/2026', quantidade: 72, diasRestantes: 2 },
]
