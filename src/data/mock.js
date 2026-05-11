import { PackagePlus, PackageMinus, BarChart3, BellRing } from 'lucide-react'

export const servicos = [
  {
    icon: PackagePlus,
    title: 'Controle de Entradas',
    description: 'Registre doações recebidas com data, doador e quantidade de cada item.',
    href: '/entradas',
  },
  {
    icon: PackageMinus,
    title: 'Controle de Saídas',
    description: 'Gerencie as distribuições realizadas para famílias e parceiros da AMA.',
    href: '/saidas',
  },
  {
    icon: BarChart3,
    title: 'Relatórios',
    description: 'Visualize métricas de estoque, doações e distribuições em tempo real.',
    href: '/relatorios',
  },
  {
    icon: BellRing,
    title: 'Alertas de Estoque',
    description: 'Monitore itens com quantidade crítica e evite falta de produtos essenciais.',
    href: '/alertas',
  },
]

export const entradas = [
  { id: 1, data: '02/05/2026', doador: 'Supermercado Bom Preço', item: 'Arroz (5kg)', quantidade: 120, status: 'Recebido', validade: '15/12/2026' },
  { id: 2, data: '03/05/2026', doador: 'Igreja São Francisco', item: 'Feijão (1kg)', quantidade: 80, status: 'Recebido', validade: '10/11/2026' },
  { id: 3, data: '04/05/2026', doador: 'Escola Municipal Central', item: 'Óleo de Soja (900ml)', quantidade: 60, status: 'Recebido', validade: '14/05/2026' },
  { id: 4, data: '05/05/2026', doador: 'Condomínio Residencial Verde', item: 'Macarrão (500g)', quantidade: 150, status: 'Recebido', validade: '20/08/2026' },
  { id: 5, data: '06/05/2026', doador: 'Padaria Estrela', item: 'Açúcar (1kg)', quantidade: 40, status: 'Recebido', validade: '01/06/2026' },
  { id: 6, data: '07/05/2026', doador: 'Mercado Popular', item: 'Leite em Pó (400g)', quantidade: 35, status: 'Recebido', validade: '12/05/2026' },
  { id: 7, data: '08/05/2026', doador: 'Associação de Bairro', item: 'Sal (1kg)', quantidade: 90, status: 'Recebido', validade: '30/06/2027' },
  { id: 8, data: '09/05/2026', doador: 'Empresa Tech Sul', item: 'Sardinha em Lata', quantidade: 72, status: 'Recebido', validade: '13/05/2026' },
]

export const saidas = [
  { id: 1, data: '03/05/2026', beneficiario: 'Família Silva', item: 'Arroz (5kg)', quantidade: 2, status: 'Distribuído' },
  { id: 2, data: '04/05/2026', beneficiario: 'Abrigo Esperança', item: 'Feijão (1kg)', quantidade: 10, status: 'Distribuído' },
  { id: 3, data: '05/05/2026', beneficiario: 'Família Souza', item: 'Óleo de Soja (900ml)', quantidade: 3, status: 'Distribuído' },
  { id: 4, data: '06/05/2026', beneficiario: 'Casa do Idoso Norte', item: 'Macarrão (500g)', quantidade: 20, status: 'Distribuído' },
  { id: 5, data: '07/05/2026', beneficiario: 'Família Oliveira', item: 'Açúcar (1kg)', quantidade: 2, status: 'Distribuído' },
  { id: 6, data: '08/05/2026', beneficiario: 'Creche Municipal', item: 'Leite em Pó (400g)', quantidade: 8, status: 'Distribuído' },
  { id: 7, data: '09/05/2026', beneficiario: 'Família Santos', item: 'Arroz (5kg)', quantidade: 1, status: 'Distribuído' },
]

export const metricas = [
  { label: 'Total de Itens em Estoque', valor: '1.847', descricao: 'unidades cadastradas' },
  { label: 'Doações Recebidas', valor: '647', descricao: 'este mês' },
  { label: 'Distribuições Realizadas', valor: '312', descricao: 'este mês' },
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
