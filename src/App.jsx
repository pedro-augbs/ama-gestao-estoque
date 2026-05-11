import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Home } from '@/pages/Home'
import { Entradas } from '@/pages/Entradas'
import { Saidas } from '@/pages/Saidas'
import { Relatorios } from '@/pages/Relatorios'
import { Alertas } from '@/pages/Alertas'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/entradas" element={<Entradas />} />
            <Route path="/saidas" element={<Saidas />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/alertas" element={<Alertas />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
